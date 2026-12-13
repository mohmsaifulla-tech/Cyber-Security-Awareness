from locust import HttpUser, task, between


class CyberSafeUser(HttpUser):
    wait_time = between(0.5, 1.5)

    @task(3)
    def health_check(self):
        self.client.get("/api/health")

    @task(2)
    def auth_status(self):
        self.client.get("/api/auth/me")

    @task(2)
    def government_stats(self):
        self.client.get("/api/government/stats")

    @task(3)
    def scan_url(self):
        self.client.post(
            "/api/scan/url",
            json={"url": "https://example.com"},
            name="/api/scan/url",
        )