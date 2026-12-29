import DashboardThemeLayout from "./_layout/DashboardLayout"

const DashboardThemeLayoutWithChildren = DashboardThemeLayout as unknown as React.ComponentType<{
  children: React.ReactNode
}>

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <DashboardThemeLayoutWithChildren>{children}</DashboardThemeLayoutWithChildren>
  )
}