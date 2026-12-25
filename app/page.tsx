import RequireUser from "@/components/RequireUser";
import SetupForm from "@/components/SetupForm";

export default function Home() {
  return (
    <RequireUser>
      <h1 className="my-8 text-center text-6xl leading-none font-black tracking-tighter sm:text-7xl">
        Speak <span className="inline-block h-[.8em] w-[1.7em] rounded-full bg-leaf align-middle" /> Up
        <br />&amp; Practise
      </h1>
      <SetupForm />
    </RequireUser>
  );
}
