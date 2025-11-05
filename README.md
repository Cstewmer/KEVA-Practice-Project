# Practice Project

A full-stack practice project with React/JavaScript frontend and Django backend, configured for free tier hosting.

## Tech Stack

- **Frontend**: React + Vite (hosted on Vercel)
- **Backend**: Django + Django REST Framework (hosted on Render)
- **Database**: PostgreSQL (hosted on Supabase)

## Project Structure

```
practice-project/
├── backend/          # Django backend
│   ├── config/       # Django project settings
│   ├── api/          # API app
│   ├── manage.py
│   ├── requirements.txt
│   ├── runtime.txt
│   └── build.sh
└── frontend/         # React frontend
    ├── src/
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## Local Development Setup

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create and activate virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

5. Run migrations:
```bash
python manage.py migrate
```

6. Create superuser (optional):
```bash
python manage.py createsuperuser
```

7. Run development server:
```bash
python manage.py runserver
```

Backend will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Run development server:
```bash
npm run dev
```

Frontend will be available at `http://localhost:5173`

## Deployment

### Database Setup (Supabase)

1. Go to [Supabase](https://supabase.com) and create a new project
2. Wait for the project to be provisioned
3. Go to Project Settings > Database
4. Copy the connection string (URI format)
5. Use this as your `DATABASE_URL` environment variable

### Backend Deployment (Render)

1. Push your code to GitHub
2. Go to [Render](https://render.com) and create a new Web Service
3. Connect your GitHub repository
4. Configure the service:
   - **Build Command**: `./build.sh`
   - **Start Command**: `gunicorn config.wsgi:application`
   - **Environment**: Python 3
5. Add environment variables:
   - `DJANGO_SECRET_KEY`: Generate a secure key
   - `DATABASE_URL`: Your Supabase connection string
   - `ALLOWED_HOSTS`: Your Render app domain (e.g., `your-app.onrender.com`)
   - `CORS_ALLOWED_ORIGINS`: Your Vercel frontend URL (e.g., `https://your-app.vercel.app`)
   - `DEBUG`: `False`
6. Deploy!

**Note**: Free tier spins down after 15 minutes of inactivity. First request after sleep will take ~30-60 seconds.

### Frontend Deployment (Vercel)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com) and import your repository
3. Configure the project:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Add environment variable:
   - `VITE_API_URL`: Your Render backend URL (e.g., `https://your-app.onrender.com`)
5. Deploy!

Auto-deploys on every push to main branch.

## API Endpoints

- `GET /health/` - Health check endpoint
- `GET /api/hello/` - Test endpoint
- `GET /admin/` - Django admin panel

## Adding New Features

### Backend (Django)

1. Create models in `backend/api/models.py`
2. Create serializers (if using DRF) in `backend/api/serializers.py`
3. Create views in `backend/api/views.py`
4. Add URL patterns in `backend/api/urls.py`
5. Run migrations:
```bash
python manage.py makemigrations
python manage.py migrate
```

### Frontend (React)

1. Create components in `frontend/src/components/`
2. Add routes or pages as needed
3. Use `fetch` or a library like `axios` to call backend APIs

## Environment Variables

### Backend (.env)
```
DJANGO_SECRET_KEY=your-secret-key
DEBUG=False
ALLOWED_HOSTS=your-domain.com,localhost
DATABASE_URL=postgresql://user:password@host:port/database
CORS_ALLOWED_ORIGINS=https://your-frontend.vercel.app
```

### Frontend (.env)
```
VITE_API_URL=https://your-backend.onrender.com
```

## Troubleshooting

### Backend won't connect to database
- Check that `DATABASE_URL` is correctly formatted
- Ensure Supabase project is not paused (free tier pauses after 1 week of inactivity)

### Frontend can't reach backend
- Check CORS settings in backend
- Verify `VITE_API_URL` is set correctly
- Check that Render service is running (might need to wake from sleep)

### Render deployment fails
- Check build logs in Render dashboard
- Verify `build.sh` has execute permissions
- Ensure all required environment variables are set

## Free Tier Limitations

- **Render**: Spins down after 15 min idle, 750 hours/month
- **Vercel**: 100 GB bandwidth, 100 deployments/month
- **Supabase**: 500 MB database, 1 GB storage, pauses after 1 week inactive

## License

This is a practice project for learning purposes.
