import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip } from "recharts";

import Card from "../../components/ui/Card";

function AttendanceChart({ data }) {
    return (
        <Card
            title="Attendance Overview"
            subtitle="Weekly classroom attendance"
        >
            <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient
                                id="attendance"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="5%"
                                    stopColor="#8b5cf6"
                                    stopOpacity={0.4}
                                />

                                <stop
                                    offset="95%"
                                    stopColor="#8b5cf6"
                                    stopOpacity={0}
                                />
                            </linearGradient>
                        </defs>

                        <XAxis dataKey="day" stroke="#71717a" />

                        <Tooltip />

                        <Area
                            type="monotone"
                            dataKey="attendance"
                            stroke="#8b5cf6"
                            fill="url(#attendance)"
                            strokeWidth={3}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
}

export default AttendanceChart;
