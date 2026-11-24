import { useMemo } from "react";

import { ScrollView } from "react-native-gesture-handler";
import { LineChart } from "react-native-gifted-charts";

import {
  CHART_LINE_COLOR,
  Y_AXIS_SECTIONS,
  roundUpToNiceMax,
} from "../electricity.constants";
import type { ElectricityAnalyticsResponse } from "../electricity.types";

const INITIAL_SPACING = 16;
const END_SPACING = 16;

type ChartPoint = { value: number; label: string };

export function ElectricityLineChart({
  response,
}: {
  response: ElectricityAnalyticsResponse;
}) {
  const chartData: ChartPoint[] = useMemo(
    () =>
      response.data.map((item) => ({
        value: item.consumption,
        label: item.month,
      })),
    [response],
  );

  const maxValue = useMemo(
    () =>
      roundUpToNiceMax(
        Math.max(...response.data.map((item) => item.consumption)),
        Y_AXIS_SECTIONS,
      ),
    [response],
  );

  const yAxisLabelTexts = useMemo(() => {
    const labels: string[] = [];
    for (let i = 0; i <= Y_AXIS_SECTIONS; i++) {
      labels.push(`${Math.round((maxValue / Y_AXIS_SECTIONS) * i)}`);
    }
    return labels;
  }, [maxValue]);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingRight: 24 }}
    >
      <LineChart
        data={chartData}
        curved
        areaChart
        disableScroll

        initialSpacing={INITIAL_SPACING}
        endSpacing={END_SPACING}

        color={CHART_LINE_COLOR}

        startFillColor={CHART_LINE_COLOR}
        endFillColor={CHART_LINE_COLOR}
        startOpacity={0.35}
        endOpacity={0.02}
        maxValue={maxValue}
        noOfSections={Y_AXIS_SECTIONS}
        yAxisLabelTexts={yAxisLabelTexts}
        yAxisTextStyle={{ fontSize: 10, color: "#71717a" }}
        yAxisLabelWidth={40}
        yAxisColor="transparent"
        xAxisColor="#e4e4e7"
        xAxisLabelTextStyle={{ fontSize: 10, color: "#71717a" }}
        rulesColor="#e4e4e7"

        dataPointsColor={CHART_LINE_COLOR}
        dataPointsRadius={4}
        isAnimated
        animationDuration={400}
      />
    </ScrollView>
  );
}
