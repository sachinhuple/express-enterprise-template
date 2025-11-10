.PHONY: install test lint docs run

install:
	npm ci

test:
	npm test

lint:
	npm run lint

docs:
	npm run docs:gen

run:
	npm start
