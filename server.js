const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const issuesResponse = {
  "issues": [
    {
      "expand": "renderedFields,names,schema,operations,editmeta,changelog,versionedRepresentations",
      "id": "10033",
      "self": "https://swiftee-gitllab.atlassian.net/rest/api/3/issue/10033",
      "key": "KAN-2",
      "fields": {
        "summary": "hello",
        "issuetype": {
          "self": "https://swiftee-gitllab.atlassian.net/rest/api/3/issuetype/10003",
          "id": "10003",
          "description": "Небольшая порция работы.",
          "iconUrl": "https://swiftee-gitllab.atlassian.net/rest/api/2/universal_avatar/view/type/issuetype/avatar/10318?size=medium",
          "name": "Задача",
          "subtask": false,
          "avatarId": 10318,
          "entityId": "2d036478-9477-416e-be99-0694761d4c8b",
          "hierarchyLevel": 0
        },
        "creator": {
          "self": "https://swiftee-gitllab.atlassian.net/rest/api/3/user?accountId=712020%3Ad01f3bf4-a2c7-4fa0-ada3-a39d76244364",
          "accountId": "712020:d01f3bf4-a2c7-4fa0-ada3-a39d76244364",
          "emailAddress": "swiftee+2@wearehackerone.com",
          "avatarUrls": {
            "48x48": "https://secure.gravatar.com/avatar/d14db6f8b9442f174f3cbc981a4d82b9?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FJD-0.png",
            "24x24": "https://secure.gravatar.com/avatar/d14db6f8b9442f174f3cbc981a4d82b9?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FJD-0.png",
            "16x16": "https://secure.gravatar.com/avatar/d14db6f8b9442f174f3cbc981a4d82b9?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FJD-0.png",
            "32x32": "https://secure.gravatar.com/avatar/d14db6f8b9442f174f3cbc981a4d82b9?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FJD-0.png"
          },
          "displayName": "John Dow",
          "active": true,
          "timeZone": "Europe/Kiev",
          "accountType": "atlassian"
        },
        "created": "2026-07-01T13:19:56.986+0300",
        "description": null,
        "project": {
          "self": "https://swiftee-gitllab.atlassian.net/rest/api/3/project/10000",
          "id": "10000",
          "key": "KAN",
          "name": "My Software Team",
          "projectTypeKey": "software",
          "simplified": true,
          "avatarUrls": {
            "48x48": "https://swiftee-gitllab.atlassian.net/rest/api/3/universal_avatar/view/type/project/avatar/10411",
            "24x24": "https://swiftee-gitllab.atlassian.net/rest/api/3/universal_avatar/view/type/project/avatar/10411?size=small",
            "16x16": "https://swiftee-gitllab.atlassian.net/rest/api/3/universal_avatar/view/type/project/avatar/10411?size=xsmall",
            "32x32": "https://swiftee-gitllab.atlassian.net/rest/api/3/universal_avatar/view/type/project/avatar/10411?size=medium"
          }
        },
        "reporter": {
          "self": "https://swiftee-gitllab.atlassian.net/rest/api/3/user?accountId=712020%3Ad01f3bf4-a2c7-4fa0-ada3-a39d76244364",
          "accountId": "712020:d01f3bf4-a2c7-4fa0-ada3-a39d76244364",
          "emailAddress": "swiftee+2@wearehackerone.com",
          "avatarUrls": {
            "48x48": "https://secure.gravatar.com/avatar/d14db6f8b9442f174f3cbc981a4d82b9?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FJD-0.png",
            "24x24": "https://secure.gravatar.com/avatar/d14db6f8b9442f174f3cbc981a4d82b9?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FJD-0.png",
            "16x16": "https://secure.gravatar.com/avatar/d14db6f8b9442f174f3cbc981a4d82b9?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FJD-0.png",
            "32x32": "https://secure.gravatar.com/avatar/d14db6f8b9442f174f3cbc981a4d82b9?d=https%3A%2F%2Favatar-management--avatars.us-west-2.prod.public.atl-paas.net%2Finitials%2FJD-0.png"
          },
          "displayName": "John Dow",
          "active": true,
          "timeZone": "Europe/Kiev",
          "accountType": "atlassian"
        },
        "priority": {
          "self": "https://swiftee-gitllab.atlassian.net/rest/api/3/priority/3",
          "iconUrl": "https://swiftee-gitllab.atlassian.net/images/icons/priorities/medium_new.svg",
          "name": "Medium",
          "id": "3"
        },
        "labels": [],
        "resolutiondate": null,
        "assignee": null,
        "updated": "2026-07-01T13:19:57.104+0300",
        "status": {
          "self": "https://swiftee-gitllab.atlassian.net/rest/api/3/status/10000",
          "description": "",
          "iconUrl": "https://swiftee-gitllab.atlassian.net/images/icons/statuses/generic.png",
          "name": "К выполнению",
          "id": "10000",
          "statusCategory": {
            "self": "https://swiftee-gitllab.atlassian.net/rest/api/3/statuscategory/2",
            "id": 2,
            "key": "new",
            "colorName": "blue-gray",
            "name": "К выполнению"
          }
        }
      }
    }
  ],
  "isLast": true
}

app.get('/', (req, res) => {
    res.send("Ok");
})

app.get('/rest/api/3/search/jql', (req, res) => {
  res.json(issuesResponse);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});