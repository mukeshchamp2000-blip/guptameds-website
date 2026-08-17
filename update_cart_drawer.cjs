const fs = require('fs');

const path = './src/components/CartDrawer.tsx';
let content = fs.readFileSync(path, 'utf8');

content = content.replace(
  "import { useCart } from '../context/CartContext';",
  "import { useCart } from '../context/CartContext';\nimport { getProductWithInventory } from '../services/databaseService';"
);

// Add checkout loading state and handle checkout
const handleCheckoutRegex = /const hasPrescriptionItems = items\.some\(\(item\) => item\.prescriptionRequired\);/m;

const newHandleCheckout = `const hasPrescriptionItems = items.some((item) => item.prescriptionRequired);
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

content = content.replace(handleCheckoutRegex, newHandleCheckout);

// Replace button onClick
const buttonRegex = /<button\s+disabled=\{!isMinOrderMet \|\| !isDeliveryAvailable\}\s+className=\{`/m;
const newButton = `{checkoutError && (
                  <div className="mb-3 bg-red-50 border border-red-200 text-red-800 p-2.5 rounded-lg text-xs flex gap-2 items-start">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <p>{checkoutError}</p>
                  </div>
                )}
                <button 
                  onClick={handleCheckout}
                  disabled={!isMinOrderMet || !isDeliveryAvailable || isCheckingOut}
                  className={\``;

content = content.replace(buttonRegex, newButton);

content = content.replace(
  "Proceed to Checkout",
  "{isCheckingOut ? 'Validating...' : 'Proceed to Checkout'}"
);

fs.writeFileSync(path, content);
