import Hero from "@/components/Hero";
import FeatureCards from "@/components/FeatureCards";
import ScrollStory from "@/components/ScrollStory";
import Thermals from "@/components/Thermals";
import PortsDiagram from "@/components/PortsDiagram";
import BatteryToggle from "@/components/BatteryToggle";
import CommandCenterMock from "@/components/CommandCenterMock";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";

export default function Home() {
    return (
        <div className="flex flex-col">
            <Hero />
            <FeatureCards />
            <ScrollStory />
            <Thermals />
            <PortsDiagram />
            <BatteryToggle />
            <CommandCenterMock />
            <Testimonials />
            <FAQ />
            <CTA />
        </div>
    );
}
