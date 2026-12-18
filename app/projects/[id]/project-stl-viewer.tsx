"use client";

import { useEffect, useRef, useState } from "react";
import {
  ACESFilmicToneMapping,
  Color,
  DirectionalLight,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { STLLoader } from "three/addons/loaders/STLLoader.js";
import { useLanguage } from "../../language";

type ProjectStlViewerProps = {
  src: string;
};

export default function ProjectStlViewer({ src }: ProjectStlViewerProps) {
  const { t } = useLanguage();
  const stageRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading"
  );
  const [progress, setProgress] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let cancelled = false;
    let animationFrame = 0;
    const abortController = new AbortController();
    let geometry: ReturnType<STLLoader["parse"]> | null = null;
    let material: MeshStandardMaterial | null = null;
    let controls: OrbitControls | null = null;
    let resizeObserver: ResizeObserver | null = null;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ antialias: true, alpha: false });
    } catch (error) {
      const message =
        error instanceof Error
          ? `${t.webglUnavailable} (${error.message})`
          : t.webglUnavailable;
      const errorFrame = window.requestAnimationFrame(() => {
        if (cancelled) return;
        setErrorMessage(message);
        setStatus("error");
      });
      return () => {
        cancelled = true;
        abortController.abort();
        window.cancelAnimationFrame(errorFrame);
      };
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.setClearColor(0x17181c);
    stage.appendChild(renderer.domElement);

    const scene = new Scene();
    scene.background = new Color(0x17181c);
    const roomEnvironment = new RoomEnvironment();
    const pmremGenerator = new PMREMGenerator(renderer);
    const environmentRenderTarget = pmremGenerator.fromScene(
      roomEnvironment,
      0.04
    );
    roomEnvironment.dispose();
    pmremGenerator.dispose();
    scene.environment = environmentRenderTarget.texture;
    scene.add(new HemisphereLight(0xfff0d7, 0x34394b, 2.2));

    const keyLight = new DirectionalLight(0xffffff, 3.2);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const fillLight = new DirectionalLight(0xb9c9ff, 1.4);
    fillLight.position.set(-5, 2, -4);
    scene.add(fillLight);

    const camera = new PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(3.2, 2.4, 3.8);

    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.minDistance = 2;
    controls.maxDistance = 8;

    // OrbitControls emits change while damping is moving the camera.
    const requestRender = () => {
      if (animationFrame || cancelled) return;
      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = 0;
        controls?.update();
        renderer.render(scene, camera);
      });
    };
    controls.addEventListener("change", requestRender);

    const resize = () => {
      const { clientWidth, clientHeight } = stage;
      if (clientWidth === 0 || clientHeight === 0) return;
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(clientWidth, clientHeight, false);
      requestRender();
    };

    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);
    resize();

    const addModelToScene = (loadedGeometry: ReturnType<STLLoader["parse"]>) => {
      if (cancelled) {
        loadedGeometry.dispose();
        return;
      }

      geometry = loadedGeometry;
      try {
        geometry.computeBoundingBox();
        const bounds = geometry.boundingBox;
        if (!bounds) {
          throw new Error(t.invalidModel);
        }

        const center = bounds.getCenter(new Vector3());
        const size = bounds.getSize(new Vector3());
        const maxDimension = Math.max(size.x, size.y, size.z);
        if (!Number.isFinite(maxDimension) || maxDimension <= 0) {
          throw new Error(t.invalidDimensions);
        }

        geometry.translate(-center.x, -center.y, -center.z);
        geometry.scale(
          2.4 / maxDimension,
          2.4 / maxDimension,
          2.4 / maxDimension
        );
        geometry.computeVertexNormals();

        material = new MeshStandardMaterial({
          color: 0xd4af37,
          metalness: 1,
          roughness: 0.2,
          envMapIntensity: 1.6,
        });
        scene.add(new Mesh(geometry, material));
        controls?.target.set(0, 0, 0);
        controls?.update();
        requestRender();
        setStatus("ready");
      } catch (error) {
        geometry.dispose();
        geometry = null;
        setStatus("error");
        setErrorMessage(
          error instanceof Error
            ? error.message
          : t.modelDisplayFailed
        );
      }
    };

    void (async () => {
      try {
        const response = await fetch(src, { signal: abortController.signal });
        if (!response.ok) {
          throw new Error(
            t.modelLoadStatus.replace("{status}", String(response.status))
          );
        }

        const totalBytes = Number(response.headers.get("content-length")) || 0;
        const reader = response.body?.getReader();
        let modelData: ArrayBuffer;
        if (reader) {
          const chunks: Uint8Array[] = [];
          let loadedBytes = 0;
          let lastReportedBytes = 0;

          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            if (!value) continue;

            chunks.push(value);
            loadedBytes += value.byteLength;
            if (
              totalBytes > 0 &&
              (loadedBytes - lastReportedBytes >= 512 * 1024 ||
                loadedBytes === totalBytes)
            ) {
              lastReportedBytes = loadedBytes;
              setProgress(
                Math.min(100, Math.round((loadedBytes / totalBytes) * 100))
              );
            }
          }

          const combinedData = new Uint8Array(loadedBytes);
          let offset = 0;
          for (const chunk of chunks) {
            combinedData.set(chunk, offset);
            offset += chunk.byteLength;
          }
          modelData = combinedData.buffer;
        } else {
          modelData = await response.arrayBuffer();
        }

        if (!cancelled) {
          addModelToScene(new STLLoader().parse(modelData));
        }
      } catch (error) {
        if (
          cancelled ||
          (error instanceof DOMException && error.name === "AbortError")
        ) {
          return;
        }

        setStatus("error");
        setErrorMessage(
          error instanceof Error
            ? error.message
            : t.modelLoadFailed
        );
      }
    })();

    return () => {
      cancelled = true;
      abortController.abort();
      window.cancelAnimationFrame(animationFrame);
      resizeObserver?.disconnect();
      controls?.removeEventListener("change", requestRender);
      controls?.dispose();
      geometry?.dispose();
      material?.dispose();
      environmentRenderTarget.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [
    src,
    t.invalidDimensions,
    t.invalidModel,
    t.modelDisplayFailed,
    t.modelLoadFailed,
    t.modelLoadStatus,
    t.webglUnavailable,
  ]);

  return (
    <div
      className="project-media-model-viewer"
      onClick={(event) => event.stopPropagation()}
    >
      <div className="project-media-model-stage" ref={stageRef}>
        {status !== "ready" && (
          <div
            className="project-media-model-status"
            role={status === "error" ? "alert" : "status"}
            aria-live="polite"
          >
            {status === "error"
              ? errorMessage
              : progress === null
                ? t.loadingModel
                : `${t.loadingModel} ${progress}%`}
          </div>
        )}
      </div>
    </div>
  );
}
