import os

dirs = [
    "app/(marketing)",
    "app/(auth)",
    "app/(onboarding)",
    "app/(app)",
    "app/u/[username]",
    "app/skills/[slug]",
    "app/api",
    "components",
    "lib",
    "data/skills"
]

for d in dirs:
    os.makedirs(d, exist_ok=True)
    print(f"Created {d}")
