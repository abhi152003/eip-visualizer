import { EipVisualizer } from "@/components/EipVisualizer";
import { eipDataset } from "@/data/eips";

export default function Home() {
  return <EipVisualizer entries={eipDataset} />;
}
