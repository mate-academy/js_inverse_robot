'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const reverse = {};
  const keys = Object.keys(robot);

  for (let i = 0; i < keys.length; i++) {
    for (let j = i + 1; j < keys.length; j++) {
      if (robot[keys[i]] === robot[keys[j]]) {
        return null;
      }
    }
  }

  for (const key in robot) {
    reverse[robot[key]] = key;
  }

  return reverse;
}

module.exports = inverseRobot;
