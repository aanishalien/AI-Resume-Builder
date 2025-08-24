import { PieChart } from '@mui/x-charts/PieChart';

export default function MentorGuide(){
    return(
    <div className="relative flex flex-col my-6 bg-white shadow-sm border-slate-200 rounded-lg w-50 p-50">
        <div className="flex items-center mb-4">
            <h5 className="ml-3 text-slate-800 text-xl font-semibold">
                AI Mentor Guide
            </h5>
        </div>
       <PieChart
            series={[
                {
                data: [
                    { id: 0, value: 10, label: 'series A' },
                    { id: 1, value: 15, label: 'series B' },
                    { id: 2, value: 20, label: 'series C' },
                ],
                },
            ]}
            width={200}
            height={200}
        />
    </div>
    )
}