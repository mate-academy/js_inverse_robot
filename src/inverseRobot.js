'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const reversedRobot = {};

  for (const key in robot) {
    const newObjectKey = robot[key];
    const newObjectValue = key;

    if (reversedRobot.hasOwnProperty(newObjectKey)) {
      return null;
    } else {
      reversedRobot[newObjectKey] = newObjectValue;
    }
  }

  return reversedRobot;
}

module.exports = inverseRobot;
