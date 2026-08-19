---
date: '2026-08-18T08:00:00.000Z'
title: "Fundamental React dan Next.js: Komponen, Props, dan State"
tagline: "Memahami tiga konsep utama untuk membangun antarmuka web interaktif."
preview: "React membuat antarmuka dari komponen yang dapat digunakan kembali, sedangkan Next.js membantu mengatur routing dan kebutuhan aplikasi web yang lebih lengkap."
image: https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1200&q=80
---

# Fundamental React dan Next.js: Komponen, Props, dan State

React adalah library JavaScript untuk membuat antarmuka berdasarkan komponen. Next.js menambahkan struktur aplikasi seperti routing berbasis file, rendering di server, dan endpoint API. Sebelum mempelajari fitur lanjutan, pahami tiga konsep berikut.

## 1. Komponen

Komponen adalah fungsi yang mengembalikan JSX. Nama komponen React biasanya diawali huruf kapital.

```jsx
function Greeting({ name }) {
  return <h1>Halo, {name}!</h1>;
}

export default function Home() {
  return <Greeting name="Nabhan" />;
}
```

Memecah halaman menjadi komponen seperti `Header`, `Button`, dan `ProjectCard` membuat kode lebih mudah dirawat. Jika sebuah bagian muncul berulang, kemungkinan bagian tersebut layak dijadikan komponen.

## 2. Props

Props adalah data yang dikirim dari komponen induk ke komponen anak. Props bersifat read-only sehingga komponen anak tidak boleh mengubahnya langsung.

```jsx
function SkillCard({ title, skills }) {
  return (
    <section>
      <h2>{title}</h2>
      {skills.map((skill) => <span key={skill}>{skill}</span>)}
    </section>
  );
}
```

`key` membantu React membedakan setiap elemen ketika array dirender. Gunakan nilai yang stabil dan unik, bukan indeks array jika data memiliki ID.

## 3. State dan event

State menyimpan data yang dapat berubah selama aplikasi berjalan. Hook `useState` membuat perubahan state memicu render ulang.

```jsx
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Diklik {count} kali
    </button>
  );
}
```

Jangan mengubah object atau array state secara langsung. Buat nilai baru menggunakan spread atau method seperti `filter` dan `map`.

## Routing di Next.js

Pada Pages Router, file di dalam `pages/` otomatis menjadi route. Contohnya:

```text
pages/index.js       -> /
pages/about.js       -> /about
pages/blog/[slug].js -> /blog/nama-artikel
```

Untuk berpindah halaman, gunakan `next/link` agar navigasi lebih efisien:

```jsx
import Link from "next/link";

<Link href="/blog">Baca blog</Link>
```

## Kesimpulan

Komponen membantu membagi UI, props mengalirkan data, dan state mengelola interaksi. Setelah tiga konsep ini dikuasai, pelajari fetching data, validasi form, autentikasi, dan optimasi gambar. Tailwind CSS atau shadcn/ui dapat ditambahkan untuk mempercepat pembuatan tampilan tanpa mengubah fondasi React.
