import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import Avatar from "./Avatar";
import styles from "./Teams.module.css";

export default function ProfileDialog({ person, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current.open) ref.current.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(event) => event.target === ref.current && ref.current.close()}
      aria-labelledby="teams-profile-name"
      className={styles.dialog}
    >
      <div className="relative flex flex-col items-center p-8 text-center">
        <button type="button" aria-label="Close profile" onClick={() => ref.current.close()} className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full hover:bg-[#a1ccff1f]">
          <X size={20} aria-hidden="true" />
        </button>
        <Avatar name={person.name} src={person.photo} className="h-44 w-44 text-4xl" />
        <h4 id="teams-profile-name" className="mt-6 text-3xl font-bold tracking-tight">{person.name}</h4>
        <p className="mt-1 text-[#addcff]">{person.designation}</p>
        <p className="mt-4 text-sm text-[#b8c6e0]">{person.role}</p>
        {person.bio && <p className="mt-3 text-sm text-[#b8c6e0]">{person.bio}</p>}
      </div>
    </dialog>
  );
}
