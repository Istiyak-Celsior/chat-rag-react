import './Loader.css';

interface LoaderProps {
    fullScreen?: boolean;
    text?: string;
}

export default function Loader({ fullScreen = true, text = "Loading..." }: LoaderProps) {
    if (!fullScreen) {
        return (
            <div className="loader-inline">
                <div className="loader-spinner"></div>
                {text && <span className="loader-text">{text}</span>}
            </div>
        );
    }

    return (
        <div className="loader-overlay">
            <div className="loader-content">
                <div className="loader-spinner"></div>
                {text && <div className="loader-text">{text}</div>}
            </div>
        </div>
    );
}
