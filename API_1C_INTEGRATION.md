# Документация API для интеграции с 1С Розница 2.0

## Обзор

Данная документация описывает API endpoints для интеграции мобильного приложения программы лояльности с системой 1С Розница 2.0. Все запросы выполняются по протоколу HTTPS с использованием JSON формата данных.

## Базовый URL

```
https://your-1c-server.ru/retail/hs/loyalty/v1
```

## Аутентификация

Все запросы к API должны содержать заголовок авторизации:

```
Authorization: Basic <base64(username:password)>
```

Или токен доступа:

```
Authorization: Bearer <access_token>
```

## Endpoints

### 1. Проверка номера телефона

Проверяет, зарегистрирован ли клиент с данным номером телефона в базе 1С Розница.

**Endpoint:** `POST /check-phone`

**Запрос:**
```json
{
  "phone": "+79991234567"
}
```

**Ответ (клиент найден):**
```json
{
  "success": true,
  "exists": true,
  "customer": {
    "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "firstName": "Иван",
    "lastName": "Иванов",
    "phone": "+79991234567",
    "email": "ivan@example.com",
    "cardNumber": "2040567891234",
    "bonusBalance": 1250,
    "registrationDate": "2023-05-15T10:30:00Z"
  }
}
```

**Ответ (клиент не найден):**
```json
{
  "success": true,
  "exists": false
}
```

**Пример использования (JavaScript):**
```javascript
async function checkPhone(phone) {
  const response = await fetch('https://your-1c-server.ru/retail/hs/loyalty/v1/check-phone', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Basic ' + btoa('username:password')
    },
    body: JSON.stringify({ phone })
  });
  return await response.json();
}
```

---

### 2. Регистрация нового клиента

Создает новую карту лояльности для клиента в системе 1С Розница.

**Endpoint:** `POST /register`

**Запрос:**
```json
{
  "firstName": "Иван",
  "lastName": "Иванов",
  "phone": "+79991234567",
  "email": "ivan@example.com",
  "password": "hashed_password_here",
  "gender": "male",
  "language": "ru"
}
```

**Ответ:**
```json
{
  "success": true,
  "customer": {
    "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "firstName": "Иван",
    "lastName": "Иванов",
    "phone": "+79991234567",
    "email": "ivan@example.com",
    "cardNumber": "2040567891234",
    "bonusBalance": 0,
    "registrationDate": "2024-11-02T12:00:00Z"
  }
}
```

**Пример использования (JavaScript):**
```javascript
async function registerCustomer(customerData) {
  const response = await fetch('https://your-1c-server.ru/retail/hs/loyalty/v1/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Basic ' + btoa('username:password')
    },
    body: JSON.stringify(customerData)
  });
  return await response.json();
}
```

---

### 3. Авторизация клиента

Проверяет учетные данные клиента и возвращает токен доступа.

**Endpoint:** `POST /login`

**Запрос:**
```json
{
  "phone": "+79991234567",
  "password": "user_password"
}
```

**Ответ:**
```json
{
  "success": true,
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "refresh_token_here",
  "expiresIn": 3600,
  "customer": {
    "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "firstName": "Иван",
    "lastName": "Иванов",
    "phone": "+79991234567",
    "email": "ivan@example.com",
    "cardNumber": "2040567891234",
    "bonusBalance": 1250
  }
}
```

---

### 4. Получение баланса бонусов

Возвращает текущий баланс бонусных рублей клиента.

**Endpoint:** `GET /balance/{customerId}`

**Ответ:**
```json
{
  "success": true,
  "customerId": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "bonusBalance": 1250,
  "activeUntil": "2025-12-31T23:59:59Z"
}
```

**Пример использования (JavaScript):**
```javascript
async function getBonusBalance(customerId, token) {
  const response = await fetch(`https://your-1c-server.ru/retail/hs/loyalty/v1/balance/${customerId}`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  return await response.json();
}
```

---

### 5. История покупок

Возвращает список покупок клиента с начисленными бонусами.

**Endpoint:** `GET /purchases/{customerId}?limit=20&offset=0`

**Параметры запроса:**
- `limit` - количество записей (по умолчанию 20)
- `offset` - смещение для пагинации (по умолчанию 0)
- `dateFrom` - начальная дата (опционально, формат: YYYY-MM-DD)
- `dateTo` - конечная дата (опционально, формат: YYYY-MM-DD)

**Ответ:**
```json
{
  "success": true,
  "total": 45,
  "purchases": [
    {
      "id": "receipt-001",
      "date": "2024-11-01T14:30:00Z",
      "amount": 3500,
      "bonusEarned": 175,
      "bonusUsed": 0,
      "storeName": "Супермаркет на Ленина",
      "storeAddress": "ул. Ленина, 25",
      "items": [
        {
          "name": "Молоко 3.2%",
          "quantity": 2,
          "price": 85,
          "total": 170
        },
        {
          "name": "Хлеб белый",
          "quantity": 1,
          "price": 45,
          "total": 45
        }
      ]
    }
  ]
}
```

**Пример использования (JavaScript):**
```javascript
async function getPurchaseHistory(customerId, token, limit = 20, offset = 0) {
  const response = await fetch(
    `https://your-1c-server.ru/retail/hs/loyalty/v1/purchases/${customerId}?limit=${limit}&offset=${offset}`,
    {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    }
  );
  return await response.json();
}
```

---

### 6. Список активных акций

Возвращает текущие акции и специальные предложения.

**Endpoint:** `GET /promotions?active=true`

**Параметры запроса:**
- `active` - только активные акции (true/false)
- `customerId` - для получения персонализированных акций (опционально)

**Ответ:**
```json
{
  "success": true,
  "promotions": [
    {
      "id": "promo-001",
      "title": "Скидка 20% на молочные продукты",
      "description": "При покупке от 3 единиц молочной продукции получите скидку 20%",
      "validFrom": "2024-11-01T00:00:00Z",
      "validUntil": "2024-11-15T23:59:59Z",
      "type": "discount",
      "value": 20,
      "isNew": true,
      "imageUrl": "https://cdn.example.com/promo-001.jpg"
    }
  ]
}
```

---

### 7. Персональные предложения

Возвращает персональные предложения для конкретного клиента.

**Endpoint:** `GET /offers/{customerId}`

**Ответ:**
```json
{
  "success": true,
  "offers": [
    {
      "id": "offer-001",
      "title": "Скидка на любимые товары",
      "description": "Специально для вас - дополнительная скидка на товары, которые вы покупаете чаще всего",
      "discount": "15%",
      "validUntil": "2024-11-10T23:59:59Z",
      "categories": ["Молочные продукты", "Хлебобулочные изделия"],
      "isActivated": false
    }
  ]
}
```

---

### 8. Начисление бонусов (webhook от кассы)

Вызывается системой 1С при совершении покупки для синхронизации с мобильным приложением.

**Endpoint:** `POST /bonus/add`

**Запрос от 1С:**
```json
{
  "customerId": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "cardNumber": "2040567891234",
  "receiptId": "receipt-123",
  "amount": 3500,
  "bonusEarned": 175,
  "bonusUsed": 0,
  "date": "2024-11-01T14:30:00Z",
  "storeId": "store-001"
}
```

**Ответ:**
```json
{
  "success": true,
  "newBalance": 1425
}
```

---

### 9. Списание бонусов

Используется на кассе для списания бонусов при оплате покупки.

**Endpoint:** `POST /bonus/redeem`

**Запрос:**
```json
{
  "customerId": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "cardNumber": "2040567891234",
  "amount": 500,
  "receiptId": "receipt-124"
}
```

**Ответ:**
```json
{
  "success": true,
  "redeemed": 500,
  "newBalance": 750
}
```

---

### 10. Обновление профиля клиента

Обновляет информацию о клиенте.

**Endpoint:** `PUT /customer/{customerId}`

**Запрос:**
```json
{
  "firstName": "Иван",
  "lastName": "Иванов",
  "email": "new.email@example.com",
  "language": "ru",
  "gender": "male"
}
```

**Ответ:**
```json
{
  "success": true,
  "customer": {
    "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "firstName": "Иван",
    "lastName": "Иванов",
    "phone": "+79991234567",
    "email": "new.email@example.com",
    "cardNumber": "2040567891234",
    "language": "ru",
    "gender": "male"
  }
}
```

---

## Коды ошибок

| Код | Описание |
|-----|----------|
| 200 | Успешный запрос |
| 400 | Неверный формат запроса |
| 401 | Не авторизован |
| 403 | Доступ запрещен |
| 404 | Ресурс не найден |
| 409 | Конфликт (например, телефон уже зарегистрирован) |
| 500 | Внутренняя ошибка сервера |

**Формат ошибки:**
```json
{
  "success": false,
  "error": {
    "code": "PHONE_ALREADY_EXISTS",
    "message": "Телефон уже зарегистрирован в системе",
    "details": "Используйте функцию восстановления пароля"
  }
}
```

---

## Работа в оффлайн режиме

### Рекомендации по кэшированию

1. **Профиль пользователя** - кэшировать в localStorage/AsyncStorage
2. **Баланс бонусов** - кэшировать с меткой времени последнего обновления
3. **История покупок** - хранить последние 100 записей локально
4. **Акции и предложения** - обновлять раз в 6 часов

### Синхронизация при восстановлении соединения

```javascript
async function syncWithServer(customerId, token) {
  try {
    // Проверяем соединение
    const balanceData = await getBonusBalance(customerId, token);
    
    // Обновляем локальный кэш
    localStorage.setItem('bonusBalance', balanceData.bonusBalance);
    localStorage.setItem('lastSync', new Date().toISOString());
    
    // Загружаем новые покупки
    const purchases = await getPurchaseHistory(customerId, token);
    localStorage.setItem('purchases', JSON.stringify(purchases));
    
    return { success: true, online: true };
  } catch (error) {
    console.error('Sync failed:', error);
    return { success: false, online: false };
  }
}
```

---

## Безопасность

1. **HTTPS обязателен** - все запросы только по защищенному протоколу
2. **Хеширование паролей** - используйте bcrypt или аналог на клиенте перед отправкой
3. **Токены доступа** - обновляйте с использованием refresh token
4. **Ограничение запросов** - не более 100 запросов в минуту на клиента
5. **Валидация данных** - проверяйте все входные данные на сервере

---

## Примеры интеграции

### Полный цикл регистрации и входа

```javascript
// 1. Проверка телефона
const phoneCheck = await checkPhone('+79991234567');

if (phoneCheck.exists) {
  // 2. Авторизация существующего пользователя
  const loginResult = await fetch('https://your-1c-server.ru/retail/hs/loyalty/v1/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      phone: '+79991234567',
      password: 'user_password'
    })
  });
  const data = await loginResult.json();
  
  // Сохраняем токен
  localStorage.setItem('accessToken', data.accessToken);
  localStorage.setItem('customerId', data.customer.id);
  
} else {
  // 3. Регистрация нового пользователя
  const registerResult = await fetch('https://your-1c-server.ru/retail/hs/loyalty/v1/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      firstName: 'Иван',
      lastName: 'Иванов',
      phone: '+79991234567',
      email: 'ivan@example.com',
      password: 'hashed_password',
      gender: 'male',
      language: 'ru'
    })
  });
  const data = await registerResult.json();
  
  // Автоматический вход после регистрации
  localStorage.setItem('customerId', data.customer.id);
  localStorage.setItem('cardNumber', data.customer.cardNumber);
}
```

---

## Поддержка

Для получения технической поддержки по интеграции обращайтесь:
- Email: support@your-company.ru
- Телефон: +7 (XXX) XXX-XX-XX
- Telegram: @your_support_bot

---

**Версия документации:** 1.0  
**Дата обновления:** 02.11.2024
