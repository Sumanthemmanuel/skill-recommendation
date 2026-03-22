import HeroAnimation from '../components/ui/HeroAnimation';

/**
 * HeroDemo Page
 * 
 * Standalone demo page to showcase the premium hero section animation.
 * Navigate to /hero-demo to view.
 */
const HeroDemo = () => {
    return (
        <div style={{
            width: '100%',
            minHeight: '100vh',
            overflow: 'hidden'
        }}>
            <HeroAnimation />
        </div>
    );
};

export default HeroDemo;
