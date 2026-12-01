-- Configure Wise deposit Wisetag (@keeratik27) and 30% deposit defaults
INSERT INTO site_settings (key, value_json, updated_at)
VALUES (
  'brand',
  '{"name":"BookWithBook.com","subtitle":"CHIANG MAI PRIVATE JIGSAW TOUR","lineOA":"@007ehjdu","lineUrl":"https://line.me/R/ti/p/@007ehjdu","whatsapp":"66974452966","wechat":"bookcoolcool","email":"support@bookwithbook.com","wiseId":"@keeratik27","wiseEnabled":true}',
  strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
)
ON CONFLICT(key) DO UPDATE SET
  value_json = json_set(site_settings.value_json, '$.wiseId', '@keeratik27', '$.wiseEnabled', json('true')),
  updated_at = excluded.updated_at;

INSERT INTO site_settings (key, value_json, updated_at)
VALUES (
  'pricing',
  '{"sedanBase":2200,"suvBase":2700,"vanBase":3200,"anchorMarkupPercent":20,"halfDayMultiplier":0.65,"overtimePerHour":350,"includedHoursFullDay":10,"includedHoursHalfDay":5,"crossZoneNear":800,"crossZoneFar":1000,"depositMode":"percent","depositValue":30}',
  strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
)
ON CONFLICT(key) DO UPDATE SET
  value_json = json_set(site_settings.value_json, '$.depositMode', 'percent', '$.depositValue', 30),
  updated_at = excluded.updated_at;
