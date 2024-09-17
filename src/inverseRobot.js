'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newBot = {};

  for (const keys in robot) {
    newBot[robot[keys]] = keys;
  }

  if (Object.keys(newBot).length
  !== Object.keys(robot).length) {
    return null;
  }

  return newBot;
}

module.exports = inverseRobot;
