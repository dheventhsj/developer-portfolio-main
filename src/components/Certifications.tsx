import "./styles/Certifications.css";
import { config } from "../config";

const Certifications = () => {
    return (
        <div className="cert-section" id="certifications">
            <div className="cert-container section-container">
                <h2>
                    My <span>Certifications</span>
                </h2>
                <div className="cert-flex">
                    {(config as any).certifications.map((cert: any, index: number) => (
                        <div className="cert-box" key={index}>
                            <div className="cert-info">
                                <div className="cert-title">
                                    <h3>0{index + 1}</h3>
                                    <div>
                                        <h4>{cert.title}</h4>
                                        <p>{cert.issuer}</p>
                                    </div>
                                </div>
                                <h4>Date & Information</h4>
                                <p className="cert-date">{cert.date}</p>
                                <p>{cert.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Certifications;
