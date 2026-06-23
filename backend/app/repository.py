from datetime import datetime

from .database import get_db
from .services.detection_service import sample_records


async def insert_detection(record: dict) -> dict:
    db = get_db()
    if db is None:
        return record
    await db.detections.update_one({"_id": record["_id"]}, {"$set": record}, upsert=True)
    return record


async def list_reports(vehicle_number: str | None = None, violation_type: str | None = None, date: str | None = None) -> list[dict]:
    db = get_db()
    if db is None:
        records = sample_records()
    else:
        query: dict = {}
        if vehicle_number:
            query["plate_number"] = {"$regex": vehicle_number, "$options": "i"}
        if violation_type:
            query["violation_type"] = {"$regex": violation_type, "$options": "i"}
        if date:
            start = datetime.fromisoformat(date)
            end = start.replace(hour=23, minute=59, second=59)
            query["timestamp"] = {"$gte": start, "$lte": end}
        records = await db.detections.find(query).sort("timestamp", -1).to_list(100)
        if not records:
            records = sample_records()

    if vehicle_number:
        records = [item for item in records if vehicle_number.upper() in item["plate_number"].upper()]
    if violation_type:
        records = [item for item in records if violation_type.lower() in item["violation_type"].lower()]
    if date:
        records = [item for item in records if item["timestamp"].date().isoformat() == date]
    return sorted(records, key=lambda item: item["timestamp"], reverse=True)


async def analytics() -> dict:
    records = await list_reports()
    total = len(records)
    helmet = sum(1 for item in records if item["violation_type"] == "Helmet Non Compliance")
    plates = sum(1 for item in records if item["plate_number"])

    def counts(field: str) -> list[dict]:
        bucket: dict[str, int] = {}
        for item in records:
            bucket[item[field]] = bucket.get(item[field], 0) + 1
        return [{"name": key, "value": value} for key, value in bucket.items()]

    daily: dict[str, int] = {}
    for item in records:
        key = item["timestamp"].date().isoformat()
        daily[key] = daily.get(key, 0) + 1

    return {
        "totals": {
            "total_violations": total,
            "helmet_violations": helmet,
            "number_plates_detected": plates,
            "daily_detection_count": sum(1 for item in records if item["timestamp"].date() == datetime.utcnow().date()),
        },
        "violation_distribution": counts("violation_type"),
        "daily_trends": [{"date": key, "detections": daily[key]} for key in sorted(daily.keys())],
        "vehicle_categories": counts("vehicle_type"),
        "top_violation_types": sorted(counts("violation_type"), key=lambda item: item["value"], reverse=True),
        "recent_logs": records[:6],
    }
