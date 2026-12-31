import Navbar from "../components/common/Navbar";
import Events from "../components/Events/Events";

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <main className="pt-16">
        <Events />
      </main>
    </div>
  );
}
