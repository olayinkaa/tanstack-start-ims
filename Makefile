dev:
	npm run dev
secret: 
	openssl rand -base64 32
check-update:
	npx npm-check-updates
cu:
	npx npm-check-updates
update-minor:
	npx npm-check-updates -u -t minor
update-patch:
	npx npm-check-updates -u -t patch
outdated:
	npm outdated