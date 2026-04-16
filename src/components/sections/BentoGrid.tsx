```tsx
import React from 'react';

const BentoGrid = () => {
  return (
    <div className="max-w-7xl mx-auto p-4 lg:p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 rounded-xl shadow-md bg-slate-100 p-4 lg:p-6">
        <div className="bg-white rounded-xl shadow-sm p-4 lg:p-6 hover:scale-105 transition duration-300">
          <h3 className="text-lg font-bold text-slate-600 mb-2">Fitur 1</h3>
          <p className="text-slate-500">Deskripsi fitur 1</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 lg:p-6 hover:scale-105 transition duration-300 col-span-2 row-span-2">
          <h3 className="text-lg font-bold text-slate-600 mb-2">Fitur 2</h3>
          <p className="text-slate-500">Deskripsi fitur 2</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 lg:p-6 hover:scale-105 transition duration-300 row-span-2">
          <h3 className="text-lg font-bold text-slate-600 mb-2">Fitur 3</h3>
          <p className="text-slate-500">Deskripsi fitur 3</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 lg:p-6 hover:scale-105 transition duration-300 col-span-2">
          <h3 className="text-lg font-bold text-slate-600 mb-2">Fitur 4</h3>
          <p className="text-slate-500">Deskripsi fitur 4</p>
        </div>
      </div>
    </div>
  );
};

export default BentoGrid;
```

Namun, untuk menambahkan efek glass morphism, Anda dapat menggunakan CSS berikut:

```css
.glass-morphism {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}
```

Dan tambahkan class `glass-morphism` pada elemen yang diinginkan:

```tsx
<div className="glass-morphism bg-white rounded-xl shadow-sm p-4 lg:p-6 hover:scale-105 transition duration-300">
  ...
</div>
```

Untuk menambahkan accent biru, Anda dapat menggunakan class `text-blue-500` atau `bg-blue-500` pada elemen yang diinginkan:

```tsx
<h3 className="text-lg font-bold text-blue-500 mb-2">Fitur 1</h3>
```