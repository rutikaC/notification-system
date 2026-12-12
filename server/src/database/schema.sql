CREATE TABLE applications(
    id UUID PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    api_key_hash VARCHAR(225) UNIQUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    application_id UUID NOT NULL REFERENCES applications(id),
    event_type VARCHAR(100) NOT NULL,
    user_id VARCHAR(100) NOT NULL,
    received_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    payload JSONB
);

CREATE INDEX idx_events_application_received
ON events(application_id, received_at DESC);

ALTER TABLE events
ADD COLUMN event_id VARCHAR(255);

ALTER TABLE events
ALTER COLUMN event_id SET NOT NULL;


ALTER TABLE events
ADD CONSTRAINT unique_application_event
UNIQUE (application_id, event_id);

CREATE TABLE outbox_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_record_id UUID REFERENCES events(id) UNIQUE NOT NULL,
    status VARCHAR(20) DEFAULT 'pending' NOT NULL,
    attempts INTEGER DEFAULT 0 NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    published_at TIMESTAMPTZ,
    last_error TEXT
);


-- notifiction table

CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_record_id UUID REFERENCES events(id) NOT NULL,
    user_id VARCHAR(100) NOT NULL,
    channel VARCHAR(20) NOT NULL,
    message TEXT NOT NULL,
    status VARCHAR(20) DEFAULT 'pending',
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- norification preferences

CREATE TABLE notification_preferences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id VARCHAR(100) NOT NULL,
    channel VARCHAR(20) NOT NULL,
    is_enabled BOOLEAN DEFAULT TRUE,
    UNIQUE (user_id, channel)
);


-- user table 
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);


-- device token

CREATE TABLE device_tokens (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id VARCHAR(100) NOT NULL,
    token TEXT NOT NULL UNIQUE,
    platform VARCHAR(20),
    created_at TIMESTAMPTZ DEFAULT NOW()
);