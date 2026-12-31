import Navbar from "../components/common/Navbar";
import Teams from "../components/Teams/Teams";

export default function TeamsPage() {
  return (
    <div className="min-h-screen bg-[#040715]">
      <Navbar />
      <main>
        <Teams />
      </main>
    </div>
  );
}
