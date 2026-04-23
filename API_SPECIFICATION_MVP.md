

## 📋 Общая информация

### Формат ответов
Все эндпоинты возвращают единый формат:

**Успех:**
```typescript
{
  success: true,
  data: <данные>
}
```

**Ошибка:**
```typescript
{
  success: false,
  message: "Описание ошибки",
  errors?: Array<{ field: string; message: string }>
}
```

### Пагинация
```typescript
{
  success: true,
  data: {
    items: <массив>,
    total: number,
    page: number,
    totalPages: number
  }
}
```

### Авторизация
```
Authorization: Bearer <jwt_token>
```

### Роли пользователей (существующие в бэке)
```typescript
enum UserRole {
  AGENT = 'agent',      // → manager в ТЗ
  MENTOR = 'mentor',    // → rop в ТЗ
  MANAGER = 'manager',  // → director в ТЗ
  ADMIN = 'admin'       // → owner в ТЗ
}
```

### Data Scope (уровень доступа к данным)
```typescript
enum DataScope {
  OWN = 'own',      // Только свои записи
  TEAM = 'team',    // Своя команда/отдел
  ALL = 'all'       // Все данные
}
```

---

## 🔴 НОВЫЕ ЭНДПОИНТЫ (требуют реализации)

---

## 1. Модуль DEALS (Сделки)

### 1.1 Получить список сделок
```
GET /deals
```

**Query параметры:**
```typescript
{
  page?: number;           // По умолчанию: 1
  limit?: number;          // По умолчанию: 20, макс: 100
  stage?: DealStage;       // Фильтр по стадии
  type?: DealType;         // Фильтр по типу (primary/secondary)
  assignedTo?: string;     // ID ответственного агента
  clientId?: string;       // ID клиента
  propertyId?: string;     // ID объекта
  search?: string;         // Поиск по адресу/клиенту
  dateFrom?: string;       // ISO дата начала
  dateTo?: string;         // ISO дата конца
}
```

**Ответ:**
```typescript
{
  success: true,
  data: {
    items: Deal[];
    total: number;
    page: number;
    totalPages: number;
  }
}
```

### 1.2 Получить сделку по ID
```
GET /deals/:id
```

**Ответ:**
```typescript
{
  success: true,
  data: Deal;
}
```

### 1.3 Создать сделку
```
POST /deals
```

**Тело запроса:**
```typescript
{
  type: 'primary' | 'secondary';
  stage: DealStage;
  clientId: string;
  propertyId?: string;
  assignedTo: string;        // ID ответственного агента
  price: number;             // Сумма сделки
  commission?: number;       // Комиссия агентства
  participants?: Array<{
    role: 'agent' | 'lawyer' | 'rop' | 'buyer' | 'seller';
    userId?: string;
    name: string;
  }>;
  checklist?: Array<{
    id: string;
    label: string;
    done: boolean;
    required: boolean;
  }>;
  notes?: string;
  expectedCloseDate?: string; // ISO дата
}
```

**Ответ:**
```typescript
{
  success: true,
  data: Deal;
}
```

### 1.4 Обновить сделку
```
PATCH /deals/:id
```

**Тело запроса:** (частичное обновление, все поля опциональны)
```typescript
{
  stage?: DealStage;
  price?: number;
  commission?: number;
  assignedTo?: string;
  participants?: Array<{...}>;
  checklist?: Array<{...}>;
  notes?: string;
  expectedCloseDate?: string;
}
```

**Ответ:**
```typescript
{
  success: true,
  data: Deal;
}
```

### 1.5 Удалить сделку
```
DELETE /deals/:id
```

**Ответ:**
```typescript
{
  success: true,
  data: { deleted: boolean };
}
```

### 1.6 Изменить стадию сделки
```
PATCH /deals/:id/stage
```

**Тело запроса:**
```typescript
{
  stage: DealStage;
  checklistResults?: Array<{
    itemId: string;
    done: boolean;
  }>;
}
```

**Ответ:**
```typescript
{
  success: true,
  data: Deal;
}
```

### 1.7 Получить статистику по сделкам
```
GET /deals/stats
```

**Query параметры:**
```typescript
{
  dateFrom?: string;
  dateTo?: string;
  assignedTo?: string;
}
```

**Ответ:**
```typescript
{
  success: true,
  data: {
    total: number;
    byStage: Record<DealStage, number>;
    byType: Record<DealType, number>;
    totalCommission: number;
    averageDealValue: number;
    conversionRate: number; // лид → сделка
  }
}
```

---

## 2. Модуль CLIENTS (Клиенты)

### 2.1 Получить список клиентов
```
GET /clients
```

**Query параметры:**
```typescript
{
  page?: number;
  limit?: number;
  segment?: ClientSegment;
  assignedTo?: string;
  search?: string;
  source?: string;
}
```

**Ответ:**
```typescript
{
  success: true,
  data: {
    items: Client[];
    total: number;
    page: number;
    totalPages: number;
  }
}
```

### 2.2 Получить клиента по ID
```
GET /clients/:id
```

**Ответ:**
```typescript
{
  success: true,
  data: Client;
}
```

### 2.3 Создать клиента
```
POST /clients
```

**Тело запроса:**
```typescript
{
  type: 'individual' | 'company';
  name: string;
  displayName?: string;
  firstName?: string;
  lastName?: string;
  phone: string;
  email?: string;
  assignedTo: string;
  segment?: ClientSegment;
  source?: string;
  notes?: string;
  interests?: string;
  budgetRange?: string;
  convertedFromLeadId?: string;
}
```

**Ответ:**
```typescript
{
  success: true,
  data: Client;
}
```

### 2.4 Обновить клиента
```
PATCH /clients/:id
```

**Тело запроса:** (частичное обновление)
```typescript
{
  name?: string;
  phone?: string;
  email?: string;
  segment?: ClientSegment;
  assignedTo?: string;
  notes?: string;
  interests?: string;
  budgetRange?: string;
  lastContactAt?: string;
}
```

**Ответ:**
```typescript
{
  success: true,
  data: Client;
}
```

### 2.5 Конвертировать лид в клиента
```
POST /clients/convert-from-lead
```

**Тело запроса:**
```typescript
{
  leadId: string;
  clientData: {
    name: string;
    phone: string;
    email?: string;
    notes?: string;
  };
}
```

**Ответ:**
```typescript
{
  success: true,
  data: {
    client: Client;
    lead: Lead; // обновлённый лид
  }
}
```

### 2.6 Получить историю взаимодействий с клиентом
```
GET /clients/:id/history
```

**Query параметры:**
```typescript
{
  page?: number;
  limit?: number;
  type?: 'call' | 'meeting' | 'email' | 'note' | 'deal';
}
```

**Ответ:**
```typescript
{
  success: true,
  data: {
    items: Array<{
      id: string;
      type: string;
      date: string;
      description: string;
      userId: string;
      userName: string;
    }>;
    total: number;
    page: number;
    totalPages: number;
  }
}
```

---

## 3. Модуль PROPERTIES (Объекты)

### 3.1 Получить список объектов
```
GET /properties
```

**Query параметры:**
```typescript
{
  page?: number;
  limit?: number;
  type?: 'primary' | 'secondary';
  status?: PropertyStatus;
  city?: string;
  district?: string;
  rooms?: number;
  priceFrom?: number;
  priceTo?: number;
  areaFrom?: number;
  areaTo?: number;
  search?: string;
  assignedTo?: string;
}
```

**Ответ:**
```typescript
{
  success: true,
  data: {
    items: Property[];
    total: number;
    page: number;
    totalPages: number;
  }
}
```

### 3.2 Получить объект по ID
```
GET /properties/:id
```

**Ответ:**
```typescript
{
  success: true,
  data: Property;
}
```

### 3.3 Создать объект
```
POST /properties
```

**Тело запроса:**
```typescript
{
  type: 'primary' | 'secondary';
  title: string;
  address: string;
  city: string;
  district?: string;
  price: number;
  area: number;
  rooms: number;
  floor?: number;
  totalFloors?: number;
  description?: string;
  images?: string[];
  assignedTo?: string;
  ownerId?: string;
  status?: PropertyStatus;
  features?: string[];
  coordinates?: { lat: number; lng: number };
}
```

**Ответ:**
```typescript
{
  success: true,
  data: Property;
}
```

### 3.4 Обновить объект
```
PATCH /properties/:id
```

**Тело запроса:** (частичное обновление)
```typescript
{
  title?: string;
  price?: number;
  status?: PropertyStatus;
  description?: string;
  images?: string[];
  assignedTo?: string;
  features?: string[];
}
```

**Ответ:**
```typescript
{
  success: true,
  data: Property;
}
```

### 3.5 Удалить объект
```
DELETE /properties/:id
```

**Ответ:**
```typescript
{
  success: true,
  data: { deleted: boolean };
}
```

### 3.6 Получить статистику по объектам
```
GET /properties/stats
```

**Ответ:**
```typescript
{
  success: true,
  data: {
    total: number;
    byType: Record<'primary' | 'secondary', number>;
    byStatus: Record<PropertyStatus, number>;
    averagePrice: number;
    averageDaysOnMarket: number;
  }
}
```

---

## 4. Модуль BOOKINGS (Брони)

### 4.1 Получить список броней
```
GET /bookings
```

**Query параметры:**
```typescript
{
  page?: number;
  limit?: number;
  status?: BookingStatus;
  propertyMarket?: 'primary' | 'secondary';
  assignedTo?: string;
  clientId?: string;
  propertyId?: string;
}
```

**Ответ:**
```typescript
{
  success: true,
  data: {
    items: Booking[];
    total: number;
    page: number;
    totalPages: number;
  }
}
```

### 4.2 Получить бронь по ID
```
GET /bookings/:id
```

**Ответ:**
```typescript
{
  success: true,
  data: Booking;
}
```

### 4.3 Создать бронь
```
POST /bookings
```

**Тело запроса:**
```typescript
{
  type: 'client' | 'apartment';
  propertyMarket: 'primary' | 'secondary';
  clientId: string;
  propertyId: string;
  assignedTo: string;
  durationHours: number;
  newBuildComplexId?: string;
  newBuildApartmentId?: string;
  agencyLotId?: string;
  notes?: string;
}
```

**Ответ:**
```typescript
{
  success: true,
  data: Booking;
}
```

### 4.4 Обновить статус брони
```
PATCH /bookings/:id/status
```

**Тело запроса:**
```typescript
{
  status: BookingStatus;
  notes?: string;
}
```

**Ответ:**
```typescript
{
  success: true,
  data: Booking;
}
```

### 4.5 Удалить бронь
```
DELETE /bookings/:id
```

**Ответ:**
```typescript
{
  success: true,
  data: { deleted: boolean };
}
```

---

## 5. Модуль REGISTRATIONS (Регистрации у застройщика)

### 5.1 Получить список регистраций
```
GET /registrations
```

**Query параметры:**
```typescript
{
  page?: number;
  limit?: number;
  status?: RegistrationStatus;
  complexId?: string;
  assignedTo?: string;
  clientId?: string;
}
```

**Ответ:**
```typescript
{
  success: true,
  data: {
    items: Registration[];
    total: number;
    page: number;
    totalPages: number;
  }
}
```

### 5.2 Получить регистрацию по ID
```
GET /registrations/:id
```

**Ответ:**
```typescript
{
  success: true,
  data: Registration;
}
```

### 5.3 Создать регистрацию
```
POST /registrations
```

**Тело запроса:**
```typescript
{
  clientId: string;
  complexId: string;
  apartmentId?: string;
  assignedTo: string;
  bookingId?: string;
  dealId?: string;
  registrationDate: string;
  documents?: string[];
  notes?: string;
}
```

**Ответ:**
```typescript
{
  success: true,
  data: Registration;
}
```

### 5.4 Обновить регистрацию
```
PATCH /registrations/:id
```

**Тело запроса:** (частичное обновление)
```typescript
{
  status?: RegistrationStatus;
  documents?: string[];
  notes?: string;
  dealId?: string;
}
```

**Ответ:**
```typescript
{
  success: true,
  data: Registration;
}
```

---

## 6. Модуль TEAM (Команда)

### 6.1 Получить список сотрудников
```
GET /team/members
```

**Query параметры:**
```typescript
{
  page?: number;
  limit?: number;
  role?: UserRole;
  department?: string;
  search?: string;
  isActive?: boolean;
}
```

**Ответ:**
```typescript
{
  success: true,
  data: {
    items: TeamMember[];
    total: number;
    page: number;
    totalPages: number;
  }
}
```

### 6.2 Получить сотрудника по ID
```
GET /team/members/:id
```

**Ответ:**
```typescript
{
  success: true,
  data: TeamMember;
}
```

### 6.3 Добавить сотрудника
```
POST /team/members
```

**Тело запроса:**
```typescript
{
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  department?: string;
  position?: string;
  managerId?: string;
  dataScope?: DataScope;
  isActive?: boolean;
}
```

**Ответ:**
```typescript
{
  success: true,
  data: TeamMember;
}
```

### 6.4 Обновить сотрудника
```
PATCH /team/members/:id
```

**Тело запроса:** (частичное обновление)
```typescript
{
  name?: string;
  phone?: string;
  role?: UserRole;
  department?: string;
  position?: string;
  managerId?: string;
  dataScope?: DataScope;
  isActive?: boolean;
}
```

**Ответ:**
```typescript
{
  success: true,
  data: TeamMember;
}
```

### 6.5 Удалить/деактивировать сотрудника
```
DELETE /team/members/:id
```

**Ответ:**
```typescript
{
  success: true,
  data: { deleted: boolean };
}
```

### 6.6 Получить KPI сотрудника
```
GET /team/members/:id/kpi
```

**Query параметры:**
```typescript
{
  dateFrom?: string;
  dateTo?: string;
}
```

**Ответ:**
```typescript
{
  success: true,
  data: {
    leadsCount: number;
    clientsCount: number;
    dealsCount: number;
    totalCommission: number;
    conversionRate: number;
    tasksCompleted: number;
    tasksPending: number;
    averageResponseTime: number; // в минутах
  }
}
```

### 6.7 Получить KPI команды
```
GET /team/kpi
```

**Query параметры:**
```typescript
{
  dateFrom?: string;
  dateTo?: string;
  department?: string;
}
```

**Ответ:**
```typescript
{
  success: true,
  data: {
    members: Array<{
      id: string;
      name: string;
      role: UserRole;
      leadsCount: number;
      dealsCount: number;
      commission: number;
      conversionRate: number;
    }>;
    total: {
      leadsCount: number;
      dealsCount: number;
      commission: number;
      averageConversionRate: number;
    };
  }
}
```

---

## 7. Модуль FINANCE (Финансы)

### 7.1 Получить финансовые транзакции
```
GET /finance/transactions
```

**Query параметры:**
```typescript
{
  page?: number;
  limit?: number;
  type?: 'income' | 'expense';
  category?: string;
  dateFrom?: string;
  dateTo?: string;
  dealId?: string;
}
```

**Ответ:**
```typescript
{
  success: true,
  data: {
    items: Transaction[];
    total: number;
    page: number;
    totalPages: number;
  }
}
```

### 7.2 Создать транзакцию
```
POST /finance/transactions
```

**Тело запроса:**
```typescript
{
  type: 'income' | 'expense';
  amount: number;
  category: string;
  description?: string;
  dealId?: string;
  date: string;
  documentUrl?: string;
}
```

**Ответ:**
```typescript
{
  success: true,
  data: Transaction;
}
```

### 7.3 Получить финансовую сводку
```
GET /finance/summary
```

**Query параметры:**
```typescript
{
  dateFrom?: string;
  dateTo?: string;
}
```

**Ответ:**
```typescript
{
  success: true,
  data: {
    totalIncome: number;
    totalExpense: number;
    profit: number;
    byCategory: Array<{
      category: string;
      amount: number;
      type: 'income' | 'expense';
    }>;
    byMonth: Array<{
      month: string;
      income: number;
      expense: number;
      profit: number;
    }>;
  }
}
```

---

## 8. Модуль DOCUMENTS (Документы)

### 8.1 Получить список документов
```
GET /documents
```

**Query параметры:**
```typescript
{
  page?: number;
  limit?: number;
  type?: string;
  entityId?: string;
  entityType?: 'lead' | 'client' | 'deal' | 'property' | 'booking';
}
```

**Ответ:**
```typescript
{
  success: true,
  data: {
    items: Document[];
    total: number;
    page: number;
    totalPages: number;
  }
}
```

### 8.2 Загрузить документ
```
POST /documents/upload
```

**Тело запроса:** (multipart/form-data)
```
file: File
entityId: string
entityType: 'lead' | 'client' | 'deal' | 'property' | 'booking'
type?: string
description?: string
```

**Ответ:**
```typescript
{
  success: true,
  data: Document;
}
```

### 8.3 Удалить документ
```
DELETE /documents/:id
```

**Ответ:**
```typescript
{
  success: true,
  data: { deleted: boolean };
}
```

---

## 9. Модуль REPORTS (Отчёты)

### 9.1 Отчёт по лидам
```
GET /reports/leads
```

**Query параметры:**
```typescript
{
  dateFrom: string;
  dateTo: string;
  source?: string;
  assignedTo?: string;
  groupBy?: 'day' | 'week' | 'month' | 'source' | 'agent';
}
```

**Ответ:**
```typescript
{
  success: true,
  data: {
    total: number;
    byStatus: Record<LeadStatus, number>;
    bySource: Array<{ source: string; count: number }>;
    byAgent: Array<{ agentId: string; agentName: string; count: number }>;
    timeline: Array<{ date: string; count: number }>;
    conversionRate: number;
  }
}
```

### 9.2 Отчёт по сделкам
```
GET /reports/deals
```

**Query параметры:**
```typescript
{
  dateFrom: string;
  dateTo: string;
  type?: DealType;
  assignedTo?: string;
  groupBy?: 'day' | 'week' | 'month' | 'type' | 'agent';
}
```

**Ответ:**
```typescript
{
  success: true,
  data: {
    total: number;
    totalCommission: number;
    averageDealValue: number;
    byStage: Record<DealStage, number>;
    byType: Record<DealType, number>;
    byAgent: Array<{ agentId: string; agentName: string; count: number; commission: number }>;
    timeline: Array<{ date: string; count: number; commission: number }>;
  }
}
```

### 9.3 Отчёт по менеджеру
```
GET /reports/manager/:id
```

**Query параметры:**
```typescript
{
  dateFrom: string;
  dateTo: string;
}
```

**Ответ:**
```typescript
{
  success: true,
  data: {
    manager: { id: string; name: string; role: UserRole };
    leads: { total: number; converted: number; conversionRate: number };
    deals: { total: number; closed: number; commission: number };
    tasks: { completed: number; pending: number; overdue: number };
    kpi: {
      plan: number;
      fact: number;
      completion: number;
    };
  }
}
```

### 9.4 Отчёт по объектам
```
GET /reports/properties
```

**Query параметры:**
```typescript
{
  dateFrom: string;
  dateTo: string;
  type?: 'primary' | 'secondary';
}
```

**Ответ:**
```typescript
{
  success: true,
  data: {
    total: number;
    byType: Record<'primary' | 'secondary', number>;
    byStatus: Record<PropertyStatus, number>;
    averageDaysOnMarket: number;
    averagePrice: number;
    sold: number;
    active: number;
  }
}
```

### 9.5 Финансовый отчёт
```
GET /reports/finance
```

**Query параметры:**
```typescript
{
  dateFrom: string;
  dateTo: string;
  groupBy?: 'day' | 'week' | 'month' | 'category';
}
```

**Ответ:**
```typescript
{
  success: true,
  data: {
    totalIncome: number;
    totalExpense: number;
    profit: number;
    byCategory: Array<{ category: string; income: number; expense: number }>;
    timeline: Array<{ date: string; income: number; expense: number; profit: number }>;
  }
}
```

---

## 10. Модуль AUTOMATIONS (Автозадачи и триггеры)

### 10.1 Получить список правил триггеров
```
GET /automations/triggers
```

**Ответ:**
```typescript
{
  success: true,
  data: TriggerRule[];
}
```

### 10.2 Создать правило триггера
```
POST /automations/triggers
```

**Тело запроса:**
```typescript
{
  name: string;
  description?: string;
  isActive: boolean;
  event: 'lead_created' | 'lead_stage_changed' | 'deal_created' | 'deal_stage_changed' | 'task_created' | 'task_due';
  conditions: Array<{
    field: string;
    operator: 'equals' | 'contains' | 'greater_than' | 'less_than' | 'is_empty';
    value: any;
  }>;
  actions: Array<{
    type: 'create_task' | 'send_notification' | 'change_stage' | 'assign_to';
    params: Record<string, any>;
  }>;
}
```

**Ответ:**
```typescript
{
  success: true,
  data: TriggerRule;
}
```

### 10.3 Обновить правило триггера
```
PATCH /automations/triggers/:id
```

**Тело запроса:** (частичное обновление)
```typescript
{
  name?: string;
  description?: string;
  isActive?: boolean;
  conditions?: Array<{...}>;
  actions?: Array<{...}>;
}
```

**Ответ:**
```typescript
{
  success: true,
  data: TriggerRule;
}
```

### 10.4 Удалить правило триггера
```
DELETE /automations/triggers/:id
```

**Ответ:**
```typescript
{
  success: true,
  data: { deleted: boolean };
}
```

---

## 11. Модуль SETTINGS (Настройки)

### 11.1 Получить настройки агентства
```
GET /settings/agency
```

**Ответ:**
```typescript
{
  success: true,
  data: AgencySettings;
}
```

### 11.2 Обновить настройки агентства
```
PATCH /settings/agency
```

**Тело запроса:**
```typescript
{
  name?: string;
  logo?: string;
  timezone?: string;
  workingHours?: { start: string; end: string };
  leadDistribution?: 'round_robin' | 'manual' | 'load_balanced';
  slaHours?: number;
}
```

**Ответ:**
```typescript
{
  success: true,
  data: AgencySettings;
}
```

### 11.3 Получить статусы лидов/сделок
```
GET /settings/statuses
```

**Ответ:**
```typescript
{
  success: true,
  data: {
    leadStages: Array<{ id: string; label: string; color: string; order: number }>;
    dealStages: Array<{ id: string; label: string; color: string; order: number }>;
  }
}
```

### 11.4 Обновить статусы
```
PATCH /settings/statuses
```

**Тело запроса:**
```typescript
{
  leadStages?: Array<{ id: string; label: string; color: string; order: number }>;
  dealStages?: Array<{ id: string; label: string; color: string; order: number }>;
}
```

**Ответ:**
```typescript
{
  success: true,
  data: {
    leadStages: Array<{...}>;
    dealStages: Array<{...}>;
  }
}
```

---

## 📦 ТИПЫ ДАННЫХ (TypeScript)

```typescript
// ─── DEALS ───────────────────────────────────────────────────────────────────

type DealStage =
  | 'showing'
  | 'deposit'
  | 'contract'
  | 'registration'
  | 'closed'
  | 'cancelled';

type DealType = 'primary' | 'secondary';

interface Deal {
  id: string;
  type: DealType;
  stage: DealStage;
  clientId: string;
  clientName: string;
  propertyId?: string;
  propertyAddress?: string;
  assignedTo: string;
  assignedToName: string;
  price: number;
  commission?: number;
  participants: Array<{
    role: 'agent' | 'lawyer' | 'rop' | 'buyer' | 'seller';
    userId?: string;
    name: string;
  }>;
  checklist: Array<{
    id: string;
    label: string;
    done: boolean;
    required: boolean;
  }>;
  notes?: string;
  expectedCloseDate?: string;
  createdAt: string;
  updatedAt: string;
  sourceLeadId?: string;
  bookingId?: string;
  registrationId?: string;
}

// ─── CLIENTS ─────────────────────────────────────────────────────────────────

type ClientSegment = 'active' | 'golden' | 'deferred' | 'archived';

interface Client {
  id: string;
  type: 'individual' | 'company';
  name: string;
  displayName: string;
  firstName?: string;
  lastName?: string;
  phone: string;
  email?: string;
  assignedTo: string;
  assignedToName: string;
  segment: ClientSegment;
  source: string;
  createdAt: string;
  lastContactAt?: string;
  convertedFromLeadId?: string;
  notes?: string;
  interests?: string;
  budgetRange?: string;
}

// ─── PROPERTIES ──────────────────────────────────────────────────────────────

type PropertyStatus = 'active' | 'reserved' | 'sold' | 'archived';

interface Property {
  id: string;
  type: 'primary' | 'secondary';
  title: string;
  address: string;
  city: string;
  district?: string;
  price: number;
  area: number;
  rooms: number;
  floor?: number;
  totalFloors?: number;
  description?: string;
  images: string[];
  assignedTo?: string;
  assignedToName?: string;
  ownerId?: string;
  status: PropertyStatus;
  features: string[];
  coordinates?: { lat: number; lng: number };
  createdAt: string;
  updatedAt: string;
  daysOnMarket: number;
}

// ─── BOOKINGS ────────────────────────────────────────────────────────────────

type BookingStatus = 'pending' | 'active' | 'rejected' | 'expired' | 'completed';

interface Booking {
  id: string;
  type: 'client' | 'apartment';
  status: BookingStatus;
  propertyMarket: 'primary' | 'secondary';
  clientId: string;
  clientName: string;
  propertyId: string;
  propertyAddress: string;
  assignedTo: string;
  assignedToName: string;
  durationHours: number;
  bookedAt: string;
  expiresAt: string;
  newBuildComplexId?: string;
  newBuildApartmentId?: string;
  agencyLotId?: string;
  dealId?: string;
  notes?: string;
  createdAt: string;
}

// ─── REGISTRATIONS ───────────────────────────────────────────────────────────

type RegistrationStatus = 'pending' | 'submitted' | 'confirmed' | 'rejected' | 'completed';

interface Registration {
  id: string;
  status: RegistrationStatus;
  clientId: string;
  clientName: string;
  complexId: string;
  complexName: string;
  apartmentId?: string;
  assignedTo: string;
  assignedToName: string;
  bookingId?: string;
  dealId?: string;
  registrationDate: string;
  documents: string[];
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

// ─── TEAM ────────────────────────────────────────────────────────────────────

interface TeamMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  department?: string;
  position?: string;
  managerId?: string;
  managerName?: string;
  dataScope: DataScope;
  isActive: boolean;
  avatarUrl?: string;
  createdAt: string;
  lastLoginAt?: string;
}

// ─── FINANCE ─────────────────────────────────────────────────────────────────

interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  description?: string;
  dealId?: string;
  date: string;
  documentUrl?: string;
  createdAt: string;
}

// ─── DOCUMENTS ───────────────────────────────────────────────────────────────

interface Document {
  id: string;
  filename: string;
  originalName: string;
  url: string;
  mimeType: string;
  size: number;
  entityId: string;
  entityType: 'lead' | 'client' | 'deal' | 'property' | 'booking';
  type?: string;
  description?: string;
  uploadedBy: string;
  uploadedByName: string;
  createdAt: string;
}

// ─── AUTOMATIONS ─────────────────────────────────────────────────────────────

interface TriggerRule {
  id: string;
  name: string;
  description?: string;
  isActive: boolean;
  event: 'lead_created' | 'lead_stage_changed' | 'deal_created' | 'deal_stage_changed' | 'task_created' | 'task_due';
  conditions: Array<{
    field: string;
    operator: 'equals' | 'contains' | 'greater_than' | 'less_than' | 'is_empty';
    value: any;
  }>;
  actions: Array<{
    type: 'create_task' | 'send_notification' | 'change_stage' | 'assign_to';
    params: Record<string, any>;
  }>;
  createdAt: string;
  updatedAt: string;
}

// ─── SETTINGS ────────────────────────────────────────────────────────────────

interface AgencySettings {
  id: string;
  name: string;
  logo?: string;
  timezone: string;
  workingHours: { start: string; end: string };
  leadDistribution: 'round_robin' | 'manual' | 'load_balanced';
  slaHours: number;
  createdAt: string;
  updatedAt: string;
}
```

---

## 🤖 ИНСТРУКЦИЯ ДЛЯ ИИ: Интеграция фронтенда с бэкендом

### Предварительные условия

1. **Бэкенд готов** — все эндпоинты из этого документа реализованы и протестированы
2. **Swagger/OpenAPI спецификация** доступна (если есть — использовать её для генерации клиентов)
3. **API-клиент из crm-code** уже перенесён в проект agencynew (`src/services/api/`)
4. **Типы данных** из этого документа добавлены в `src/types/`

### Шаг 1: Расширение API-клиента

```typescript
// src/services/api/index.ts — добавить новые модули

import { createDealsMethods } from './deals';
import { createClientsMethods } from './clients';
import { createPropertiesMethods } from './properties';
import { createBookingsMethods } from './bookings';
import { createRegistrationsMethods } from './registrations';
import { createTeamMethods } from './team';
import { createFinanceMethods } from './finance';
import { createDocumentsMethods } from './documents';
import { createReportsMethods } from './reports';
import { createAutomationsMethods } from './automations';
import { createSettingsMethods } from './settings';

// ... в функции создания apiService добавить:

const deals = createDealsMethods(ctx);
const clients = createClientsMethods(ctx);
const properties = createPropertiesMethods(ctx);
const bookings = createBookingsMethods(ctx);
const registrations = createRegistrationsMethods(ctx);
const team = createTeamMethods(ctx);
const finance = createFinanceMethods(ctx);
const documents = createDocumentsMethods(ctx);
const reports = createReportsMethods(ctx);
const automations = createAutomationsMethods(ctx);
const settings = createSettingsMethods(ctx);

export const apiService = {
  ...auth,
  ...leads,
  ...tasks,
  ...calendar,
  ...notes,
  ...notifications,
  ...appeals,
  ...files,
  ...online,
  ...admin,
  // Новые модули:
  ...deals,
  ...clients,
  ...properties,
  ...bookings,
  ...registrations,
  ...team,
  ...finance,
  ...documents,
  ...reports,
  ...automations,
  ...settings,
};
```

### Шаг 2: Создание методов для каждого модуля

Для каждого модуля создать файл по шаблону:

```typescript
// src/services/api/deals.ts

import type { AxiosInstance } from 'axios';
import type { ApiResponse, Deal, DealStage, DealType } from './types';
import { getAuthQuery } from './client';

export type ApiContext = { api: AxiosInstance };

export function createDealsMethods(ctx: ApiContext) {
  const { api } = ctx;
  const auth = () => getAuthQuery();

  return {
    getDeals(params?: {
      page?: number;
      limit?: number;
      stage?: DealStage;
      type?: DealType;
      assignedTo?: string;
      clientId?: string;
      propertyId?: string;
      search?: string;
      dateFrom?: string;
      dateTo?: string;
    }): Promise<ApiResponse<{ items: Deal[]; total: number; page: number; totalPages: number }>> {
      return api.get('/deals', { params: { ...params, ...auth() } }).then((r) => r.data);
    },

    getDeal(id: string): Promise<ApiResponse<Deal>> {
      return api.get(`/deals/${id}`, { params: auth() }).then((r) => r.data);
    },

    createDeal(data: Omit<Deal, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Deal>> {
      return api.post('/deals', data, { params: auth() }).then((r) => r.data);
    },

    updateDeal(id: string, data: Partial<Deal>): Promise<ApiResponse<Deal>> {
      return api.patch(`/deals/${id}`, data, { params: auth() }).then((r) => r.data);
    },

    deleteDeal(id: string): Promise<ApiResponse<{ deleted: boolean }>> {
      return api.delete(`/deals/${id}`, { params: auth() }).then((r) => r.data);
    },

    updateDealStage(id: string, data: { stage: DealStage; checklistResults?: Array<{ itemId: string; done: boolean }> }): Promise<ApiResponse<Deal>> {
      return api.patch(`/deals/${id}/stage`, data, { params: auth() }).then((r) => r.data);
    },

    getDealsStats(params?: { dateFrom?: string; dateTo?: string; assignedTo?: string }): Promise<ApiResponse<{
      total: number;
      byStage: Record<DealStage, number>;
      byType: Record<DealType, number>;
      totalCommission: number;
      averageDealValue: number;
      conversionRate: number;
    }>> {
      return api.get('/deals/stats', { params: { ...params, ...auth() } }).then((r) => r.data);
    },
  };
}
```

### Шаг 3: Замена моков на реальные API-вызовы

**Было (с моками):**
```typescript
// src/pages/modules/DealsPage.tsx
import { dealsMock } from '@/data/deals-mock';

function DealsPage() {
  const [deals, setDeals] = useState(dealsMock);
  // ...
}
```

**Стало (с API):**
```typescript
// src/pages/modules/DealsPage.tsx
import { apiService } from '@/services/api';
import type { Deal } from '@/types/deals';

function DealsPage() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDeals = async () => {
      try {
        setLoading(true);
        const response = await apiService.getDeals({ page: 1, limit: 50 });
        if (response.success && response.data) {
          setDeals(response.data.items);
        } else {
          setError(response.message || 'Ошибка загрузки сделок');
        }
      } catch (err) {
        setError('Не удалось загрузить сделки');
      } finally {
        setLoading(false);
      }
    };

    fetchDeals();
  }, []);

  if (loading) return <div>Загрузка...</div>;
  if (error) return <div>Ошибка: {error}</div>;

  return (
    // ... рендер списка сделок
  );
}
```

### Шаг 4: Создание React Query хуков (рекомендуется)

Для кэширования и оптимизации запросов создать хуки:

```typescript
// src/hooks/useDeals.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiService } from '@/services/api';

export function useDeals(params?: Parameters<typeof apiService.getDeals>[0]) {
  return useQuery({
    queryKey: ['deals', params],
    queryFn: () => apiService.getDeals(params),
  });
}

export function useCreateDeal() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Parameters<typeof apiService.createDeal>[0]) =>
      apiService.createDeal(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['deals'] });
    },
  });
}

export function useUpdateDealStage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: { stage: string } }) =>
      apiService.updateDealStage(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['deals'] });
    },
  });
}
```

### Шаг 5: Обработка ошибок

Создать единый обработчик ошибок:

```typescript
// src/lib/api-error-handler.ts
import { toast } from 'sonner'; // или другая библиотека уведомлений

export function handleApiError(error: unknown, context?: string) {
  console.error(`API Error [${context}]:`, error);

  let message = 'Произошла ошибка';

  if (typeof error === 'object' && error !== null && 'message' in error) {
    message = (error as any).message;
  }

  // Специфичные ошибки
  if (message.includes('401') || message.includes('Unauthorized')) {
    toast.error('Сессия истекла. Пожалуйста, войдите снова.');
    // Редирект на логин
    window.location.href = '/login';
    return;
  }

  if (message.includes('403') || message.includes('Forbidden')) {
    toast.error('У вас нет доступа к этому действию');
    return;
  }

  if (message.includes('404') || message.includes('Not Found')) {
    toast.error('Ресурс не найден');
    return;
  }

  toast.error(message);
}
```

### Шаг 6: Маппинг ролей

Создать утилиту для маппинга ролей между бэком и фронтом:

```typescript
// src/lib/role-mapper.ts
import type { UserRole as BackendRole } from '@/services/api/types';
import type { UserRole as FrontendRole } from '@/types/auth';

const ROLE_MAP: Record<BackendRole, FrontendRole> = {
  agent: 'manager',
  mentor: 'rop',
  manager: 'director',
  admin: 'owner',
};

const REVERSE_ROLE_MAP: Record<FrontendRole, BackendRole> = {
  manager: 'agent',
  rop: 'mentor',
  director: 'manager',
  owner: 'admin',
  marketer: 'agent', // временно
  procurement_head: 'agent', // временно
  administrator: 'admin',
  trainee: 'agent', // временно
  lawyer: 'agent', // временно
  finance: 'agent', // временно
  hr: 'agent', // legacy
  partner: 'agent', // legacy
};

export function mapBackendRole(role: BackendRole): FrontendRole {
  return ROLE_MAP[role] || 'manager';
}

export function mapFrontendRole(role: FrontendRole): BackendRole {
  return REVERSE_ROLE_MAP[role] || 'agent';
}
```

### Шаг 7: Интеграция дашбордов

Для каждого ролевого дашборда заменить моки на API:

```typescript
// src/components/dashboard/roles/ManagerDashboard.tsx

// Было:
const TODAY_TASKS = [/* моки */];
const INCOMING = [/* моки */];

// Стало:
import { useDeals } from '@/hooks/useDeals';
import { useTasks } from '@/hooks/useTasks';
import { useLeads } from '@/hooks/useLeads';

function ManagerDashboard() {
  const { data: dealsData } = useDeals({ assignedTo: currentUser.id });
  const { data: tasksData } = useTasks({ assignedTo: currentUser.id, status: 'pending' });
  const { data: leadsData } = useLeads({ assignedTo: currentUser.id });

  const deals = dealsData?.data?.items || [];
  const tasks = tasksData?.data?.items || [];
  const leads = leadsData?.data?.items || [];

  // ... использовать реальные данные
}
```

### Шаг 8: Тестирование

1. **Unit-тесты** для каждого API-метода:
```typescript
// tests/api/deals.test.ts
import { apiService } from '@/services/api';

describe('Deals API', () => {
  it('should fetch deals', async () => {
    const response = await apiService.getDeals({ page: 1, limit: 10 });
    expect(response.success).toBe(true);
    expect(response.data).toBeDefined();
  });
});
```

2. **E2E-тесты** для критических путей:
```typescript
// tests/e2e/deals.spec.ts
import { test, expect } from '@playwright/test';

test('create deal from lead', async ({ page }) => {
  await page.goto('/dashboard/login');
  await page.fill('[name="email"]', 'test@example.com');
  await page.click('button[type="submit"]');
  
  await page.goto('/dashboard/leads');
  await page.click('[data-testid="convert-to-deal"]');
  await page.fill('[name="price"]', '10000000');
  await page.click('button[type="submit"]');
  
  await expect(page.locator('[data-testid="deal-created"]')).toBeVisible();
});
```

### Шаг 9: Оптимизация производительности

1. **Пагинация** — использовать для всех списков
2. **Infinite scroll** — для больших списков (лиды, объекты)
3. **Debounce** — для поиска (300ms)
4. **Optimistic updates** — для быстрых действий (смена стадии, отметка задачи)
5. **Prefetching** — для часто используемых данных (дашборд)

### Шаг 10: Чек-лист перед деплоем

- [ ] Все API-методы реализованы и протестированы
- [ ] Обработка ошибок работает корректно
- [ ] Загрузка (loading states) отображается для всех запросов
- [ ] Пагинация работает для всех списков
- [ ] Роли маппятся корректно
- [ ] Data Scope соблюдается (own/team/all)
- [ ] E2E-тесты проходят
- [ ] Производительность в норме (запросы < 500ms)
- [ ] Кэширование настроено (React Query)
- [ ] Токен обновляется при истечении

---

## 📊 Приоритет реализации эндпоинтов

### P0 — Критично (без этого MVP не работает)
1. Deals (CRUD + статистика)
2. Clients (CRUD + конвертация из лида)
3. Team (список + KPI)

### P1 — Важно (нужно для полноценного демо)
4. Properties (CRUD + статистика)
5. Bookings (CRUD)
6. Reports (лиды, сделки, менеджер)
7. Finance (транзакции + сводка)

### P2 — Желательно (улучшает UX)
8. Registrations (CRUD)
9. Documents (CRUD + upload)
10. Automations (триггеры)
11. Settings (настройки)

---

## 🚀 Быстрый старт для ИИ

1. **Начни с P0** — Deals, Clients, Team
2. **Используй шаблон** из Шага 2 для создания методов
3. **Замени моки** в существующих компонентах на API-вызовы
4. **Добавь React Query** хуки для кэширования
5. **Протестируй** каждый модуль отдельно
6. **Переходи к P1** только когда P0 полностью работает

**Важно:** Если какой-то эндпоинт не работает или возвращает ошибку — не блокируйся, переходи к следующему. Вернись к проблемному позже.
