import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip } from "recharts";
import { skillRadar } from "@/data/skills";
import GlassCard from "@/components/ui/GlassCard";

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { subject, value } = payload[0].payload;
  return (
    <div className="glass rounded-lg px-3 py-2 font-mono text-xs">
      <p className="text-current/60">{subject}</p>
      <p className="text-[var(--color-accent-cyan)]">{value}/100</p>
    </div>
  );
}

export default function SkillsRadar() {
  return (
    <GlassCard className="p-4 sm:p-8" tilt={false}>
      <div className="mb-2 flex items-center justify-between">
        <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">Skills Radar</h3>
        <span className="eyebrow text-current/40">Self-Rated</span>
      </div>
      <div className="h-72 w-full sm:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={skillRadar} outerRadius="72%">
            <PolarGrid stroke="currentColor" strokeOpacity={0.15} />
            <PolarAngleAxis
              dataKey="subject"
              tick={{ fill: "currentColor", fontSize: 11, opacity: 0.6 }}
            />
            <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
            <Radar
              name="Proficiency"
              dataKey="value"
              stroke="var(--color-accent-cyan)"
              fill="var(--color-accent-violet)"
              fillOpacity={0.35}
              strokeWidth={2}
              animationDuration={1200}
            />
            <Tooltip content={<CustomTooltip />} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
