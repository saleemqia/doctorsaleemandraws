import SubPage from "./SubPage";
import Infographics from "@/components/dental/Infographics";
import AnimatedTips from "@/components/dental/AnimatedTips";

// /infographics: one-page visual explanations (care, gums, decay, sensitivity, food).
const InfographicsPage = () => <SubPage name="infographics">{() => (
  <>
    <Infographics />
    <AnimatedTips />
  </>
)}</SubPage>;

export default InfographicsPage;
