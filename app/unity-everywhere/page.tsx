import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Unity Everywhere",
};

export default function UnityEverywherePage() {
  return (
    <>
      <section id="start" className="section hero">
        <div className="container w-container">
          <h1 data-w-id="82c6540d-0b0a-e430-699d-4ad6ffcf974c" style={{ opacity: 0 }}>
            The Uniform of Unity
          </h1>
        </div>
      </section>
      <div className="section bg_image t-shirt-front"></div>
      <div className="section bg_image t-shirt-back"></div>
      <section id="end" className="section hero">
        <div className="container w-container">
          <h2 data-w-id="cf974fc1-f6c4-13a9-d754-ee9ab69a360c" style={{ opacity: 0 }}>
            Coming Soon
          </h2>
        </div>
      </section>
    </>
  );
}
