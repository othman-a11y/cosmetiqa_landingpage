type ComparisonRow = {
  criteria: string
  cosmetiqa: string
  excel: string
  erp: string
}

type ComparisonDict = {
  title: string
  subtitle: string
  criteria: string
  cosmetiqa: string
  excel: string
  erp: string
  rows: ComparisonRow[]
}

export default function ComparisonTable({
  dict,
  id,
}: {
  dict: ComparisonDict
  id?: string
}) {
  return (
    <section id={id ?? 'comparison'} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] mb-4">{dict.title}</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">{dict.subtitle}</p>
          <div className="w-16 h-1 bg-[#1B5FA8] rounded-full mx-auto mt-6" />
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-500 bg-[#F8F9FA] rounded-tl-xl">
                  {dict.criteria}
                </th>
                <th className="py-4 px-6 bg-[#1B5FA8] text-white text-sm font-bold text-center">
                  <div className="flex items-center justify-center gap-1">
                    <span className="text-[#E87B3E]">★</span>
                    {dict.cosmetiqa}
                  </div>
                </th>
                <th className="py-4 px-6 bg-[#F8F9FA] text-gray-500 text-sm font-semibold text-center">
                  {dict.excel}
                </th>
                <th className="py-4 px-6 bg-[#F8F9FA] text-gray-500 text-sm font-semibold text-center rounded-tr-xl">
                  {dict.erp}
                </th>
              </tr>
            </thead>
            <tbody>
              {dict.rows.map((row, i) => (
                <tr
                  key={i}
                  className={`border-b border-gray-100 transition-colors hover:bg-gray-50/50 ${
                    i % 2 === 0 ? 'bg-white' : 'bg-[#F8F9FA]/30'
                  }`}
                >
                  <td className="py-4 px-6 text-sm font-medium text-[#1A1A2E]">
                    {row.criteria}
                  </td>
                  <td className="py-4 px-6 text-sm text-center bg-[#1B5FA8]/5 border-x-2 border-[#1B5FA8]/20 font-medium text-[#1A1A2E]">
                    {row.cosmetiqa}
                  </td>
                  <td className="py-4 px-6 text-sm text-center text-gray-600">{row.excel}</td>
                  <td className="py-4 px-6 text-sm text-center text-gray-600">{row.erp}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td className="py-4 px-6 rounded-bl-xl bg-[#F8F9FA]" />
                <td className="py-4 px-6 bg-[#1B5FA8] rounded-b-xl">
                  <a
                    href="#contact"
                    className="block text-center text-white text-sm font-semibold hover:text-[#E87B3E] transition-colors"
                  >
                    Demander une démo →
                  </a>
                </td>
                <td className="py-4 px-6 bg-[#F8F9FA]" />
                <td className="py-4 px-6 bg-[#F8F9FA] rounded-br-xl" />
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </section>
  )
}
