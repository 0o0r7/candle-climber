import Proto3D from "@/components/cc/Proto3D";

export const metadata = {
  title: "PROTO 3D — Stage 01",
  description: "Three.js prototype: one chart-shaped stage, follow camera, green holds, red crumbles.",
  robots: { index: false, follow: false },
};

export default function Proto3DPage() {
  return <Proto3D />;
}
