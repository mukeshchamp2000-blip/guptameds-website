const fs = require('fs');

const path = './src/components/CategorySection.tsx';
let content = fs.readFileSync(path, 'utf8');

content = content.replace(
  "import React, { useMemo } from 'react';",
  "import React, { useState, useEffect } from 'react';"
);

content = content.replace(
  "import medicinesData from '../data/medicinesDatabase.json';\nimport { MedicineRecord } from '../types/medicineDatabase';",
  "import { getAllMedicines } from '../services/databaseService';\nimport { MasterMedicineRecord } from '../types/database';"
);

content = content.replace(/const dynamicCategories = useMemo\(\(\) => \{[\s\S]*?\}, \[\]\);/m, `const [dynamicCategories, setDynamicCategories] = useState<{id: string, name: string, iconName: string}[]>([]);

  useEffect(() => {
    getAllMedicines().then(medicines => {
      const categoryCounts: Record<string, number> = {};
      medicines.forEach(med => {
        if (med.category) {
          categoryCounts[med.category] = (categoryCounts[med.category] || 0) + 1;
        }
      });

      // Sort by count descending and take top 8
      const topCategoriesList = Object.entries(categoryCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 8)
        .map(([name], index) => {
          let iconName = 'Box';
          const lowerName = name.toLowerCase();
          if (lowerName.includes('vitamin') || lowerName.includes('supplement')) iconName = 'Pill';
          else if (lowerName.includes('diabetes')) iconName = 'Activity';
          else if (lowerName.includes('device')) iconName = 'Stethoscope';
          else if (lowerName.includes('care') || lowerName.includes('skin')) iconName = 'Heart';
          else if (lowerName.includes('ayurved') || lowerName.includes('herb')) iconName = 'Leaf';
          else if (lowerName.includes('homeopath')) iconName = 'FlaskConical';
          else if (lowerName.includes('baby') || lowerName.includes('mom')) iconName = 'Baby';
          else if (lowerName.includes('pain') || lowerName.includes('relief')) iconName = 'ActivitySquare';

          return {
            id: \`cat-\${index}\`,
            name,
            iconName
          };
        });

      setDynamicCategories(topCategoriesList);
    });
  }, []);`);

fs.writeFileSync(path, content);
