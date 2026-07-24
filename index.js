#!/usr/bin/env node

import fs from "node:fs";
import process from "node:process";

const user = process.argv[2];
const gitUrl = `https://api.github.com/users/${user}/events`;
let output = `Output:\n`;

function eventTypeParser(event){
  const { type, payload } = event;

  switch (type) {
    case 'ForkEvent':
      return payload.forkee?.full_name || '';
    case 'PushEvent':
      return payload.ref || '';
    case 'GollumEvent':
      return payload.pages?.[0]?.action || '';
    case 'CreateEvent':
    case 'DeleteEvent':
      // Captures whether a 'branch', 'tag', or 'repository' was created/deleted
      return payload.ref_type || ''; 
    case 'WatchEvent':
      // Triggered when a repository is starred
      return payload.action || 'started'; 
    case 'PullRequestEvent':
    case 'IssuesEvent':
    case 'IssueCommentEvent':
    case 'ReleaseEvent':
    case 'PullRequestReviewEvent':
    case 'PullRequestReviewCommentEvent':
    case 'CommitCommentEvent':
    case 'MemberEvent':
      return payload.action || '';
    case 'PublicEvent':
      // PublicEvent payloads are empty; action is implied
      return 'publicized'; 
    default:
      // Fallback for any rare or newly introduced event types
      return payload.action || payload.ref_type || '';
  }
}

async function fetchGitHubAPI(){
  //Checking the User
  if (!user){
    console.error("Error: Provide an GitHub user, please.")
  }

  //Fetching The User data with the API
  try {
    const response = await fetch(gitUrl,{
      headers: {
        "User-Agent":"Git_User_Activity_CLI",
        "Accept":"application/vnd.github.v3+json"
      }
    })
    if (!response.ok){
      throw new Error(`GitHub API ERROR: ${response.status}: ${response.statusText}` )
    }
    const data = await response.json()
    const eventCounts = new Map()

    for (const event of data){
      const type = event.type
      const repoName = event.repo.name
      const action = eventTypeParser(event)
      const key = `${type}|${repoName}|${action}`
      eventCounts.set(key,(eventCounts.get(key) || 0) + 1)
    }
    
    for (const [key,amount] of eventCounts.entries()){
      const [type,repoName,action] = key.split('|')
      switch (type) {
      case "CommitCommentEvent": {
        output += amount > 1 ? `- Commented in a Commit ${amount} times to ${repoName}\n` : `- Commented in a commit to ${repoName}\n`
        break;
      }
      case "CreateEvent":
      case "DeleteEvent": {
         output += amount > 1 ? `- ${type.slice(0,-5) + 'd'} a ${action} ${amount} times at ${repoName}\n` : `- ${type.slice(0,-5) + 'd'} a ${action} at ${repoName}\n`;
        break;
      }
      case "DiscussionEvent": {
        output += amount > 1 ? `- ${action} a discussion ${amount} times about ${repoName}\n`:`- ${action} a discussion about ${repoName}\n`;
        break;
      }
      case "ForkEvent":{
        output += amount > 1 ? `- ${type.slice(0,-5) + 'ed'} ${amount} times to ${action}\n` : `- ${type.slice(0,-5) + 'ed'} to ${action}\n`;
        break;}
      case "GollumEvent":{
        output += amount > 1 ? `- ${action} a wiki ${amount} times about ${repoName}\n`: `- ${action} a wiki about ${repoName}\n`
        break;}
      case "IssueCommentEvent":{
        output += amount > 1 ? `- ${action} an Issue comment ${amount} times about ${repoName}\n` : `- ${action} an Issue comment about ${repoName}\n`
        break;}
      case "IssuesEvent":{
        output += amount > 1 ? `- ${action} an Issue ${amount} times on ${repoName}\n` : `- ${action} an Issue on ${repoName}\n`;
        break;}
      case "MemberEvent":{
        output += amount > 1 ? `- ${action} a member ${amount} times on ${repoName}\n` : `- ${action} a member on ${repoName}\n`;
        break;}
      case "PublicEvent":{
        output += amount > 1 ? `- Made public the repo ${repoName} ${amount} times\n` : `- Made public the repo ${repoName}\n` ;
        break;}
      case "PullRequestEvent":{
        output += amount > 1 ? `- ${action} a Pull request to ${repoName} ${amount} times\n` : `- ${action} a Pull request to ${repoName}\n`;
        break;}
      case "PullRequestReviewEvent":{
        output += amount > 1 ? `- ${action} a Pull review ${amount} times to ${repoName}\n` : `- ${action} a Pull review to ${repoName}\n`
        break;}
      case "PullRequestReviewCommentEvent":{
        output += amount > 1 ? `- ${action} a comment to a Pull Request Review ${amount} times about ${repoName}\n` : `- ${action} a comment to a Pull Request Review about ${repoName}\n`
        break;}
      case "PushEvent":{
        output += amount > 1 ? `- Pushed to the repo ${repoName} to the branch/tag ${action} ${amount} times\n` : `- Pushed to the repo ${repoName} to the branch/tag ${action}\n`
        break;}
      case "ReleaseEvent":{
        output += amount > 1 ? `- ${action} the Repo ${repoName} ${amount} times\n` : `- ${action} the Repo ${repoName}\n`
        break;}
      case "WatchEvent": {
        output += amount > 1 ? `- ${action} a watch on ${repoName} ${amount} times\n` : `- ${action} a watch on ${repoName}\n`
        break;
      }
    }
    }
    console.log(output)
  } catch (e) {
    console.error(`Error: ${e}`)
  }
}

fetchGitHubAPI()

/* console.log(events,events.length);
 */