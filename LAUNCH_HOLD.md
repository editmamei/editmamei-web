# This branch waits for a launch

`dev` holds a version of the site that goes live together with other changes (prices, products, services). While this
file exists, `deploy.yml` and `web-release.yml` refuse to publish it. Whoever runs the launch deletes this file as one of
the launch's steps.
