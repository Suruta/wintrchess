export interface Plan {
    id: string;
    /** Price in USD */
    price: number;
    interval: "year";
}

/**
 * Subscription plans. Only a yearly plan is offered for now
 * (no monthly). Change the price here.
 */
const plans: Plan[] = [
    { id: "yearly", price: 29.99, interval: "year" }
];

export default plans;
