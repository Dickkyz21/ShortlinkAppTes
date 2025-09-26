# 🔗 Shortlink Generator (Supabase + Vercel)

A simple **URL shortener** built with **Vercel Serverless Functions** and **Supabase** as a persistent database.  
It allows anyone to generate custom shortlinks and redirect them online.

---

## 📂 Project Structure
```
shortlink-supabase/
 ├─ api/
 │   ├─ shorten.js   # API endpoint to create shortlink
 │   └─ [id].js      # API endpoint to redirect to original URL
 ├─ public/
 │   └─ index.html   # Frontend form to generate shortlinks
 ├─ vercel.json      # Vercel routing configuration
 └─ package.json     # Dependencies
```

---

## 🚀 Features
- Generate shortlinks with random IDs or custom aliases.  
- Store links permanently using **Supabase Postgres**.  
- Redirect users to the original URL when they open the shortlink.  
- Simple **frontend form** to create links.  
- Deployable on **Vercel (free tier)**.  

---

## 🛠️ Setup

### 1. Create Supabase Project
1. Sign up at [Supabase](https://supabase.com).  
2. Create a new project.  
3. In the **SQL Editor**, run:
   ```sql
   create table shortlinks (
     id text primary key,
     url text not null,
     created_at timestamp default now()
   );
   ```
4. Copy your **Project URL** and **Anon Key** from `Settings → API`.

---

### 2. Configure Environment Variables
In your Vercel project settings, add:

- `SUPABASE_URL` → your Supabase project URL  
- `SUPABASE_KEY` → your Supabase **anon key**

---

### 3. Deploy to Vercel
Install [Vercel CLI](https://vercel.com/download) and deploy:

```bash
npm install -g vercel
vercel login
vercel
```

---

## 📖 API Endpoints

### `POST /api/shorten`
Create a shortlink.

**Request body (JSON):**
```json
{
  "url": "https://example.com",
  "custom": "myalias"
}
```

**Response:**
```json
{
  "short": "yourdomain.vercel.app/myalias"
}
```

---

### `GET /:id`
Redirects to the original URL.  

Example:  
Visiting  
```
https://yourdomain.vercel.app/myalias
```
will redirect to  
```
https://example.com
```

---

## 🌐 Frontend Usage
Open `/index.html` (already deployed on Vercel) and use the form to create new shortlinks.  

- Enter the original URL  
- (Optional) Enter a custom alias  
- Click **Generate** → get your shortlink  

---

## ⚠️ Notes
- Supabase free tier has limits; consider upgrading if you expect high traffic.  
- If you don’t provide a `custom` alias, a random 6-character ID will be generated.  
- To extend features, you can add:
  - Admin dashboard (view/edit/delete links)  
  - Authentication (Supabase Auth)  
  - Analytics (track clicks)  

---

✅ This project is lightweight, fast, and perfect for learning **Serverless + Supabase integration**.  
