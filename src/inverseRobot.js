'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const reverse = {};

  for (const key in robot) {
    reverse[robot[key]] = key;
  }

  const robotKeys = Object.keys(robot);
  const reverseKeys = Object.keys(reverse);

  if (robotKeys.length !== reverseKeys.length) {
    return null;
  }

  return reverse;
}

module.exports = inverseRobot;
