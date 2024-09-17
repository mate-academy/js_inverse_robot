/* eslint-disable no-console */
'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const reverseRobot = {};
  const uniqCheck = [];

  for (const key in robot) {
    reverseRobot[robot[key]] = key;
  }

  for (const key of Object.values(robot)) {
    if (!uniqCheck.includes(key)) {
      uniqCheck.push(key);
    }
  }

  if (uniqCheck.length < (Object.values(robot)).length) {
    return null;
  }

  return reverseRobot;
}

module.exports = inverseRobot;
