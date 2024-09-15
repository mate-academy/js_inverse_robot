'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const entries = Object.entries(robot);
  const reversedRobotArray = [];
  const keys = Object.keys(robot);

  for (let i = 0; i < entries.length; i++) {
    reversedRobotArray.push(entries[i].reverse());
  }

  for (let i = 0; i < keys.length; i++) {
    for (let j = i + 1; j < keys.length; j++) {
      if (robot[keys[i]] === robot[keys[j]]) {
        return null;
      }
    }
  }

  return Object.fromEntries(entries);
}

module.exports = inverseRobot;
