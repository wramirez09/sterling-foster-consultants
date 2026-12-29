import { createFileRoute, Outlet } from '@tanstack/react-router'
import { InnerFooter } from '@/components/Footer'

/** Shared layout for every page except home, which has its own footer. */
export const Route = createFileRoute('/_inner')({
  component: InnerLayout,
})

function InnerLayout() {
  return (
    <>
      <main>
        <Outlet />
      </main>
      <InnerFooter />
    </>
  )
}
