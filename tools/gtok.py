# 用 .swarm/keys/shared/gcp-drive-token.json 的 refresh_token 換一個新的 access token（只印 token）
import json,urllib.request,urllib.parse
d=json.load(open('/home/dsh/workspace/swarm/.swarm/keys/shared/gcp-drive-token.json'))
b=urllib.parse.urlencode({'client_id':d['client_id'],'client_secret':d['client_secret'],'refresh_token':d['refresh_token'],'grant_type':'refresh_token'}).encode()
print(json.load(urllib.request.urlopen(urllib.request.Request(d.get('token_uri','https://oauth2.googleapis.com/token'),data=b)))['access_token'])
