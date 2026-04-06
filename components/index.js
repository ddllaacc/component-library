// Homebase Component Library
export * from "./tokens.js";
export * from "./primitives.jsx";
export * from "./listing.jsx";
export * from "./cart.jsx";
export * from "./pdp.jsx";
export * from "./content.jsx";
export * from "./feedback.jsx";
export * from "./aliases.js";

// ============================================
// FULL MANIFEST - All Domain Components
// ============================================

export const FULL_MANIFEST = {
  // Checkout Domain - Molecule Components
  CheckoutPayment: {
    category: "molecule",
    domain: "checkout",
    figmaNode: "18273:33812",
    surface: "checkout_payment_step",
    description: "Payment method card with optional financing section (BNPL)",
    props: ["cardType", "lastFour", "expiry", "name", "showFinancing"],
  },
  CheckoutProduct: {
    category: "molecule",
    domain: "checkout",
    figmaNode: "18268:5227",
    surface: "checkout_order_review",
    description: "Product line item with image, details, price, and remove action",
    props: ["productName", "option", "qty", "price", "showRemove", "src"],
  },
  CheckoutService: {
    category: "molecule",
    domain: "checkout",
    figmaNode: "18272:5451",
    surface: "checkout_services",
    description: "Service line item (protection/assembly) attached to products",
    props: ["service", "serviceName", "provider", "price", "showRemove"],
  },
  CheckoutOrderSummary: {
    category: "molecule",
    domain: "checkout",
    figmaNode: "18273:33526",
    surface: "checkout_order_totals",
    description: "Order totals with optional line items and rewards banner",
    props: ["itemCount", "showServices", "showProSavings", "showBulkSavings", "showPromoCode", "showGiftCard", "showEmployeeDiscount", "showRewards"],
  },
  CheckoutDonation: {
    category: "molecule",
    domain: "checkout",
    figmaNode: "18274:34314",
    surface: "checkout_donation_addon",
    description: "Charitable donation add-on with amount input and ATC button",
    props: ["org", "amount", "showAddToCart", "src"],
  },
};
