from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from contextlib import asynccontextmanager
from app.core.config import settings
from app.db.connection import connect_db, disconnect_db

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    await connect_db()
    yield
    # Shutdown
    await disconnect_db()

app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc",
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.BACKEND_CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Health check
@app.get("/health")
async def health_check():
    return {"status": "healthy", "version": settings.APP_VERSION, "service": settings.APP_NAME}

# ============================================================================
# AUTH ROUTES
# ============================================================================

from pydantic import BaseModel, EmailStr

class RegisterRequest(BaseModel):
    email: EmailStr
    password: str
    name: str
    organizationName: str
    organizationType: str

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

@app.post("/api/v1/auth/register")
async def register(data: RegisterRequest):
    # Demo implementation - in production this would create user/org in DB
    return {
        "data": {
            "user": {
                "id": "usr_demo_123",
                "email": data.email,
                "name": data.name,
                "status": "ACTIVE",
            },
            "organization": {
                "id": "org_demo_123",
                "name": data.organizationName,
                "type": data.organizationType,
                "contactEmail": data.email,
            },
            "access_token": "demo_access_token",
            "refresh_token": "demo_refresh_token",
        }
    }

@app.post("/api/v1/auth/login")
async def login(data: LoginRequest):
    # Demo implementation
    return {
        "data": {
            "user": {
                "id": "usr_demo_123",
                "email": data.email,
                "name": "Jan Kowalski",
                "status": "ACTIVE",
            },
            "organization": {
                "id": "org_demo_123",
                "name": "EM Truck Sp. z o.o.",
                "type": "BROKER",
                "contactEmail": "biuro@emtruck.pl",
            },
            "access_token": "demo_access_token",
            "refresh_token": "demo_refresh_token",
        }
    }

@app.post("/api/v1/auth/refresh")
async def refresh(refresh_token: str):
    return {
        "data": {
            "access_token": "demo_access_token_new",
            "refresh_token": refresh_token,
        }
    }

@app.post("/api/v1/auth/logout")
async def logout():
    return {"data": {"success": True}}

@app.get("/api/v1/auth/me")
async def get_me():
    return {
        "data": {
            "id": "usr_demo_123",
            "email": "admin@emtruck.pl",
            "name": "Jan Kowalski",
            "status": "ACTIVE",
        }
    }

# ============================================================================
# LOADS / ORDERS
# ============================================================================

@app.get("/api/v1/loads")
async def get_loads():
    return {
        "data": {
            "items": [],
            "total": 0,
            "page": 1,
            "page_size": 20,
            "total_pages": 0,
        }
    }

@app.get("/api/v1/loads/{load_id}")
async def get_load(load_id: str):
    return {"data": {"id": load_id}}

# ============================================================================
# CARRIERS
# ============================================================================

@app.get("/api/v1/carriers")
async def get_carriers():
    return {"data": {"items": [], "total": 0, "page": 1, "page_size": 20, "total_pages": 0}}

# ============================================================================
# CLIENTS (CRM)
# ============================================================================

@app.get("/api/v1/clients")
async def get_clients():
    return {"data": {"items": [], "total": 0, "page": 1, "page_size": 20, "total_pages": 0}}

@app.get("/api/v1/contacts")
async def get_contacts():
    return {"data": {"items": [], "total": 0, "page": 1, "page_size": 20, "total_pages": 0}}

# ============================================================================
# DEALS PIPELINE
# ============================================================================

@app.get("/api/v1/deals")
async def get_deals():
    return {"data": {"items": [], "total": 0, "page": 1, "page_size": 20, "total_pages": 0}}

@app.get("/api/v1/deals/kanban")
async def get_deals_kanban():
    return {"data": {
        "NEW": [],
        "QUALIFIED": [],
        "PROPOSAL": [],
        "NEGOTIATION": [],
        "WON": [],
        "LOST": [],
    }}

# ============================================================================
# TASKS
# ============================================================================

@app.get("/api/v1/tasks")
async def get_tasks():
    return {"data": {"items": [], "total": 0, "page": 1, "page_size": 20, "total_pages": 0}}

@app.get("/api/v1/tasks/my")
async def get_my_tasks():
    return {"data": {"items": [], "total": 0, "page": 1, "page_size": 20, "total_pages": 0}}

# ============================================================================
# FLEET & ASSIGNMENTS
# ============================================================================

@app.get("/api/v1/vehicles")
async def get_vehicles():
    return {"data": {"items": [], "total": 0, "page": 1, "page_size": 20, "total_pages": 0}}

@app.get("/api/v1/drivers")
async def get_drivers():
    return {"data": {"items": [], "total": 0, "page": 1, "page_size": 20, "total_pages": 0}}

@app.get("/api/v1/assignments")
async def get_assignments():
    return {"data": {"items": [], "total": 0, "page": 1, "page_size": 20, "total_pages": 0}}

@app.get("/api/v1/assignments/calendar")
async def get_assignments_calendar():
    return {"data": {"events": [], "conflicts": []}}

# ============================================================================
# FINANCE
# ============================================================================

@app.get("/api/v1/invoices")
async def get_invoices():
    return {"data": {"items": [], "total": 0, "page": 1, "page_size": 20, "total_pages": 0}}

# ============================================================================
# DASHBOARD
# ============================================================================

@app.get("/api/v1/dashboard/kpis")
async def get_dashboard_kpis():
    return {
        "data": {
            "activeOrders": 12,
            "totalRevenueCents": 285000000,
            "totalMarginCents": 42500000,
            "avgMarginPct": 14.9,
            "pendingInvoicesCents": 125000000,
            "overdueInvoicesCents": 15000000,
            "activeVehicles": 8,
            "availableDrivers": 6,
            "openDeals": 7,
            "dealsWonThisMonth": 3,
            "dealsLostThisMonth": 1,
            "aiUsageThisMonth": 1247,
            "aiCostThisMonthCents": 0,
        }
    }

# ============================================================================
# AI ENDPOINTS
# ============================================================================

@app.post("/api/v1/ai/parse-email")
async def ai_parse_email(content: dict):
    return {"data": {"parsed": True, "loads": [], "carriers": [], "summary": "Demo AI email parsing"}}

@app.post("/api/v1/ai/hunt-loads")
async def ai_hunt_loads(criteria: dict):
    return {"data": []}

@app.post("/api/v1/ai/match-carriers/{load_id}")
async def ai_match_carriers(load_id: str, limit: int = 5):
    return {"data": []}

@app.post("/api/v1/ai/negotiate-rate")
async def ai_negotiate_rate(data: dict):
    return {"data": {"suggestedRate": 0, "confidence": 0.85}}

@app.post("/api/v1/ai/monitor-orders")
async def ai_monitor_orders():
    return {"data": []}

@app.get("/api/v1/ai/financial-insights")
async def ai_financial_insights():
    return {"data": []}

# ============================================================================
# LEAD GEN
# ============================================================================

@app.get("/api/v1/leads")
async def get_leads():
    return {"data": {"items": [], "total": 0, "page": 1, "page_size": 20, "total_pages": 0}}

@app.get("/api/v1/campaigns")
async def get_campaigns():
    return {"data": []}

@app.get("/api/v1/email-templates")
async def get_email_templates():
    return {"data": []}

# ============================================================================
# SUBSCRIPTION & BILLING (Paddle)
# ============================================================================

from pydantic import BaseModel

class CheckoutRequest(BaseModel):
    price_id: str

@app.get("/api/v1/subscription")
async def get_subscription():
    return {"data": {"status": "active", "plan": "Starter", "price_cents": 29900, "currency": "PLN"}}

@app.post("/api/v1/subscription/checkout")
async def create_checkout(data: CheckoutRequest):
    # Paddle checkout integration
    checkout_url = f"https://checkout.paddle.com/{data.price_id}"
    return {"data": {"url": checkout_url}}

@app.post("/api/v1/subscription/billing-portal")
async def billing_portal():
    return {"data": {"url": "https://billing.paddle.com/portal"}}

@app.post("/api/v1/paddle/webhook")
async def paddle_webhook(payload: dict):
    # Sync subscription status from Paddle webhook
    return {"data": {"received": True}}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)