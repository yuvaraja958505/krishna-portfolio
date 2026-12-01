# Dr. Krishnan Sampath Portfolio – REST API Documentation

Base URL: `http://localhost/krishna/backend/api` (or proxied via Vite at `/api`)

---

## 1. Authentication

Admin endpoints require a Bearer token in the `Authorization` header:
```http
Authorization: Bearer <token>
```

### POST `/admin/login`
Authenticates the admin user.
* **Payload:**
```json
{
  "username": "admin",
  "password": "admin123"
}
```
* **Success Response (200 OK):**
```json
{
  "success": true,
  "status": 200,
  "message": "Login successful",
  "data": {
    "token": "eyJpZCI6MSwidXNlcm5hbWUi...",
    "user": {
      "id": 1,
      "username": "admin",
      "email": "admin@drkrishnansampath.in",
      "full_name": "Administrator",
      "role": "admin"
    }
  }
}
```

### POST `/admin/logout`
Logs out and destroys session.

### GET `/admin/me`
Returns details of the currently authenticated administrator.

---

## 2. Public Endpoints

### GET `/profile`
Retrieves Dr. Krishnan Sampath's professional profile, verified credentials, honorific title, hero kicker, short bio, and full bio.

### GET `/settings`
Retrieves global website settings, navigation structure, and social media links.

### GET `/services`
Retrieves active services displayed on the homepage and services sections.

### GET `/coaching`
Retrieves verified executive and founder coaching programs.

### GET `/consulting`
Retrieves verified corporate consulting practice areas.

### GET `/mentoring`
Retrieves corporate mentorship retainers and next-gen governance programs.

### GET `/achievements`
Retrieves verified achievements and milestones.

### GET `/testimonials`
Retrieves verified customer and peer endorsements.

### GET `/experience`
Retrieves professional experience, educational qualifications, and research publications.

### GET `/blog`
Retrieves published thought leadership articles.
* Query Parameters:
  * `category` (optional): Filter by category ID.
  * `search` (optional): Search across title, excerpt, and content.

### GET `/blog/categories`
Retrieves all blog categories.

### GET `/blog/{slug}`
Retrieves a specific article by its URL slug and increments the view counter.

### POST `/contact`
Public contact inquiry form submission with rate limiting and server-side validation.
* **Payload:**
```json
{
  "name": "Rajesh Varma",
  "email": "r.varma@company.com",
  "phone": "+91 98400 12345",
  "subject": "Executive / Founder Coaching",
  "message": "We would like to explore strategic coaching for our managing directors."
}
```

---

## 3. Admin CRUD Endpoints (Protected)

* `GET /admin/dashboard`: Metrics counts (inquiries, programs, services, articles, system diagnostics).
* `POST /admin/profile`: Update Dr. Krishnan Sampath's profile details.
* `POST /admin/settings`: Update website settings and social links.
* `GET|POST /admin/services`: List and create services.
* `PUT|DELETE /admin/services/{id}`: Update or delete a service.
* `GET|POST /admin/coaching`: List and create coaching programs.
* `PUT|DELETE /admin/coaching/{id}`: Update or delete a coaching program.
* `GET|POST /admin/consulting`: List and create consulting programs.
* `PUT|DELETE /admin/consulting/{id}`: Update or delete a consulting program.
* `GET|POST /admin/mentoring`: List and create mentoring programs.
* `PUT|DELETE /admin/mentoring/{id}`: Update or delete a mentoring program.
* `GET|POST /admin/achievements`: List and create achievements.
* `PUT|DELETE /admin/achievements/{id}`: Update or delete an achievement.
* `GET|POST /admin/testimonials`: List and create testimonials.
* `PUT|DELETE /admin/testimonials/{id}`: Update or delete a testimonial.
* `GET|POST /admin/blog`: List and create blog posts.
* `PUT|DELETE /admin/blog/{id}`: Update or delete a blog post.
* `GET /admin/contact`: List all inquiries.
* `PUT /admin/contact/{id}/read`: Mark inquiry as read.
* `DELETE /admin/contact/{id}`: Delete an inquiry.
* `GET /admin/contact/export`: Download all inquiries as a CSV spreadsheet.
* `POST /admin/upload`: Upload image to `/backend/uploads/` (JPG, PNG, WEBP, GIF, SVG up to 5MB).

