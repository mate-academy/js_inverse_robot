'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const repaireBot = {};

  for (const key in robot) {
    if (repaireBot.hasOwnProperty(robot[key])) {
      return null;
    }

    repaireBot[robot[key]] = key;
  }

  return repaireBot;
}

module.exports = inverseRobot;
