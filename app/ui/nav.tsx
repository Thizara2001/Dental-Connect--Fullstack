import NavLink from "@/app/components/NavLink";

export default async function Nav() {
  return (
    <nav
      className={
        "flex flex-row items-center w-full overflow-x-auto sticky top-0 bg-blue-950"
      }
    >
      <NavLink href={"/"}>Home</NavLink>
      <NavLink href={""}>Find a Dentist</NavLink>
      <NavLink href={""}>About</NavLink>
      <NavLink href={""}>Contact</NavLink>
    </nav>
  );
}
