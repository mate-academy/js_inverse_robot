'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  let result = [];
  const values = Object.values(robot);
  const uniqueValues = new Set(values);

  if (uniqueValues.size !== values.length) {
    return null;
  }

  result = Object.entries(robot);

  for (const a of result) {
    a.reverse();
  }

  return Object.fromEntries(result);
}

module.exports = inverseRobot;
