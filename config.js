// One block per client. The tag link ends with ?client=<key>, e.g. ?client=demo1
// To add a client: copy a block, change the key and details.
// Leave out instagram, menu, wifi or highlights if the client doesn't need them.
const CLIENTS = {
  demo1: {
    name: "Demo Cafe",
    tagline: "Thanks for stopping by.",
    google: "https://g.page/r/YOUR-REVIEW-LINK/review",
    instagram: "https://instagram.com/yourhandle",
    wifi: { name: "DemoCafe_Guest", password: "welcome123" },
    // Optional: your own review prompts (label = chip, text = phrase used in the draft)
    highlights: [
      { label: "Coffee", text: "the coffee was rich and well made" },
      { label: "Food", text: "the food was fresh and tasty" },
      { label: "Service", text: "the staff were friendly and quick" },
      { label: "Ambience", text: "the place had a warm, relaxed feel" }
    ],
    // Restaurants only: this fills menu.html. veg: true = veg, false = non-veg
    menu: [
      { category: "Coffee", items: [
        { name: "Filter Coffee", price: 80, desc: "South Indian style, served hot", veg: true },
        { name: "Cold Brew", price: 160, desc: "Steeped for 18 hours", veg: true }
      ]},
      { category: "Snacks", items: [
        { name: "Paneer Sandwich", price: 150, desc: "Grilled with mint chutney", veg: true },
        { name: "Chicken Puff", price: 90, desc: "Baked fresh each morning", veg: false }
      ]}
    ]
  },
  demo2: {
    name: "Demo Salon",
    tagline: "We’d love your feedback.",
    google: "https://g.page/r/YOUR-REVIEW-LINK/review",
    instagram: "https://instagram.com/yourhandle"
  }
};
