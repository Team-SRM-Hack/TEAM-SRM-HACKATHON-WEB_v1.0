import Navbar from "../components/common/Navbar";
import Domains from "../components/Domains/Domains";

export default function DomainsPage() {
  return (
    <div className="min-h-screen bg-[#020716]">
      <Navbar />
      <main className="pt-16">
        <Domains />
      </main>
    </div>
  );
}
