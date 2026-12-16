import React, { useState } from "react";
import { useTranslation } from "react-i18next";

import plans from "@/constants/plans";
import Button from "@/components/common/Button";
import ButtonColour from "@/components/common/Button/Colour";
import LogMessage from "@/components/common/LogMessage";
import BlurredNoiseBackground from "@/components/common/BlurredNoiseBackground";

import * as styles from "./Premium.module.css";

import iconPremium from "@assets/img/icons/enginepremium.png";

const features = [ "engine", "archive", "noAds", "support" ];

function Premium() {
    const { t } = useTranslation("premium");

    const [ plan ] = useState(plans[0]);
    const [ notice, setNotice ] = useState(false);

    // TODO: connect a real payment provider (Stripe, etc.) here.
    // For now this is just a placeholder, nothing is charged.
    function subscribe() {
        setNotice(true);
    }

    return <div className={styles.wrapper}>
        <div className={styles.titleSection}>
            <div className={styles.title}>
                <BlurredNoiseBackground
                    width={400}
                    height={67}
                    density={10}
                    colours={[ "var(--ui-blue)", "var(--ui-lavender)" ]}
                />

                <img src={iconPremium} height={45} style={{ zIndex: 1 }} />

                <span style={{ fontSize: "2rem", zIndex: 1 }}>
                    {t("title")}
                </span>
            </div>

            <div className={styles.titleDescription}>
                {t("description")}
            </div>
        </div>

        <div className={styles.card}>
            <div className={styles.planName}>
                {t("plans.yearly.name")}
            </div>

            <div className={styles.price}>
                <span className={styles.amount}>${plan.price.toFixed(2)}</span>
                <span className={styles.interval}>/ {t("year")}</span>
            </div>

            <div className={styles.perMonth}>
                {t("perMonth", { price: (plan.price / 12).toFixed(2) })}
            </div>

            <ul className={styles.features}>
                {features.map(key => <li key={key}>
                    ✓ {t(`features.${key}`)}
                </li>)}
            </ul>

            <Button
                style={{
                    backgroundColor: ButtonColour.BLUE,
                    width: "100%",
                    justifyContent: "center"
                }}
                onClick={subscribe}
            >
                {t("subscribe")}
            </Button>
        </div>

        {notice && <LogMessage theme="info">
            {t("notice")}
        </LogMessage>}
    </div>;
}

export default Premium;
