const fs = require('fs');
const path = './src/components/CartDrawer.tsx';
let content = fs.readFileSync(path, 'utf8');

const target = "const hasPrescriptionItems = items.some(item => item.prescriptionRequired);";
const replacement = `const hasPrescriptionItems = items.some(item => item.prescriptionRequired);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleCheckout = async () => {
    setCheckoutError(null);
    setIsCheckingOut(true);
    try {
      for (const item of items) {
        const prodInv = await getProductWithInventory(item.id);
        if (!prodInv) {
          setCheckoutError(\`Product \${item.name} is no longer available.\`);
          setIsCheckingOut(false);
          return;
        }
        const { inventory } = prodInv;
        if (!inventory.is_active) {
          setCheckoutError(\`Product \${item.name} is currently inactive.\`);
          setIsCheckingOut(false);
          return;
        }
        if (inventory.selling_price === null || inventory.selling_price === undefined) {
          setCheckoutError(\`Price is unavailable for \${item.name}.\`);
          setIsCheckingOut(false);
          return;
        }
        if (inventory.stock_quantity < item.quantity) {
          setCheckoutError(\`Not enough stock for \${item.name}. Only \${inventory.stock_quantity} left.\`);
          setIsCheckingOut(false);
          return;
        }
        if (inventory.expiry_date && new Date(inventory.expiry_date) < new Date()) {
          setCheckoutError(\`Product \${item.name} has expired.\`);
          setIsCheckingOut(false);
          return;
        }
      }
      alert("Checkout successful! (In a real app, this would create an order and proceed to payment)");
      // Clear cart or redirect here in a real app
    } catch (error) {
      setCheckoutError("Failed to validate cart. Please try again.");
    }
    setIsCheckingOut(false);
  };`;

content = content.replace(target, replacement);

fs.writeFileSync(path, content);
