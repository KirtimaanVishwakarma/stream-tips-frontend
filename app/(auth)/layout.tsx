import Image from "next/image"
import Logo from "@/public/bolt_streamtips.svg"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <main className="bg-surface min-h-screen flex justify-center items-center flex-col">
      <section className="w-full max-w-100 flex flex-col items-center gap-4">
        <Image src={Logo} alt="Logo" height={60} />
        <div className="bg-success-container w-full border border-outline-variant rounded-xl p-6 shadow-2xl flex flex-col justify-center items-center gap-6">
          {children}
        </div>
      </section>
    </main>
  )
}