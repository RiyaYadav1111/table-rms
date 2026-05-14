import TableCard from "./TableCard";

function TablesPage() {

  return (

    <div className="min-h-screen bg-[#f7f3eb] p-6">

      <div className="flex">

        <div className="w-64"></div>

        <div className="flex-1 bg-[#fffdf9] rounded-[35px] border border-[#eadfce] p-8">

          <div className="flex justify-center mb-10">

            <h1 className="bg-[#f5e2c2] text-[#c3871c] px-10 py-3 rounded-2xl text-2xl font-bold shadow-sm">TABLE MANAGEMENT</h1>
          </div>

          <div className="flex justify-between items-center mb-10">
                <h2 className="text-5xl font-bold text-[#3b1d0f]">
                    Tables
                </h2>


            <button className="bg-[#d89216] hover:bg-[#c98510] text-white px-6 py-3 rounded-2xl text-lg font-semibold transition">
                + Add Table
            </button>
            </div>

          <div className="flex flex-wrap gap-6">

            <TableCard number="1" status="Available" />
            <TableCard number="2" status="Available" />
            <TableCard number="3" status="Occupied" />
            <TableCard number="4" status="Occupied" />
            <TableCard number="5" status="Available" />
            <TableCard number="6" status="Available" />
            <TableCard number="7" status="Occupied" />
            <TableCard number="8" status="Reserved" />
            <TableCard number="9" status="Available" />
            <TableCard number="10" status="Available" />
            <TableCard number="11" status="Available" />
            <TableCard number="12" status="Reserved" />

    </div>
    </div>
    </div>
    </div>
);
}

export default TablesPage;