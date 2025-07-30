import FaceSeekWidget from "../components/FaceSeekWidget";

const REF = process.env.NEXT_PUBLIC_FACESEEK_REF || "YOURCODE";

export default function Page() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Is this stock photo what it claims to be?</h1>
      <p>A quick pre-purchase check for AI-generated or recycled stock images.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <p><small>Licence checks still belong with the agency.</small></p>
    </main>
  );
}
