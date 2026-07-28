import { ColorForm } from "@/components/ColorForm";
import { deleteColor } from "@/lib/actions/colors";
import { getColors, isColorsEnabled } from "@/lib/queries/colors";

export default async function AdminColorsPage() {
  const colors = await getColors();
  const colorsReady = await isColorsEnabled();

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Boje</h1>
          <p className="admin-page-description">
            Upravljajte bojama koje se mogu dodeliti proizvodima i koristiti u
            filterima kataloga.
          </p>
        </div>
      </div>

      {!colorsReady ? (
        <div className="admin-alert !mt-0 border-amber-400/25 bg-amber-500/10 !text-amber-100">
          Tabela <code className="font-mono">colors</code> još nije kreirana u
          bazi. Pokrenite <code className="font-mono">supabase/add-colors.sql</code>{" "}
          u Supabase SQL Editoru, zatim{" "}
          <code className="font-mono">node scripts/setup-colors.mjs</code>.
        </div>
      ) : null}

      <ColorForm />

      <div className="admin-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[rgba(214,178,94,0.12)] bg-[rgba(214,178,94,0.06)]">
              <th className="px-4 py-3 text-left text-[0.6875rem] font-bold tracking-[0.12em] text-[#D6B25E] uppercase">
                Uzorak
              </th>
              <th className="px-4 py-3 text-left text-[0.6875rem] font-bold tracking-[0.12em] text-[#D6B25E] uppercase">
                Naziv
              </th>
              <th className="px-4 py-3 text-left text-[0.6875rem] font-bold tracking-[0.12em] text-[#D6B25E] uppercase">
                Slug
              </th>
              <th className="px-4 py-3 text-left text-[0.6875rem] font-bold tracking-[0.12em] text-[#D6B25E] uppercase">
                Hex
              </th>
              <th className="px-4 py-3 text-left text-[0.6875rem] font-bold tracking-[0.12em] text-[#D6B25E] uppercase">
                Redosled
              </th>
              <th className="px-4 py-3 text-right text-[0.6875rem] font-bold tracking-[0.12em] text-[#D6B25E] uppercase">
                Akcije
              </th>
            </tr>
          </thead>
          <tbody>
            {colors.map((color) => (
              <tr
                key={color.id}
                className="border-b border-[rgba(248,245,239,0.06)] transition hover:bg-[rgba(214,178,94,0.05)]"
              >
                <td className="px-4 py-3">
                  <span
                    className="inline-block size-8 rounded-full border border-[rgba(214,178,94,0.18)]"
                    style={{ backgroundColor: color.hex }}
                    aria-hidden
                  />
                </td>
                <td className="px-4 py-3 font-medium">{color.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{color.slug}</td>
                <td className="px-4 py-3 font-mono text-xs">{color.hex}</td>
                <td className="px-4 py-3">{color.sort_order}</td>
                <td className="px-4 py-3 text-right">
                  <form action={deleteColor.bind(null, color.id)}>
                    <button type="submit" className="admin-sidebar-logout !w-auto px-3 py-1.5 text-xs">
                      Obriši
                    </button>
                  </form>
                </td>
              </tr>
            ))}
            {colors.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-8 text-center text-muted-foreground"
                >
                  Nema definisanih boja. Dodajte prvu boju iznad.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
